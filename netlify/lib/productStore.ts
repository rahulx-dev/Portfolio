import { getStore } from "@netlify/blobs";
import { createHmac, randomUUID } from "crypto";
import { PRODUCTS } from "../../lib/data";

export const VALID_SLUGS = new Set(PRODUCTS.map((p) => p.slug));
const DOWNLOAD_COOLDOWN_MS = 10_000;

export interface StoredReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicReview extends StoredReview {
  isOwner: boolean;
}

export interface ProductMetrics {
  totalDownloads: number;
  totalUsers: number;
}

export interface ProductStatsSummary extends ProductMetrics {
  reviewCount: number;
  averageRating: number | null;
}

export const JSON_HEADERS = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export function isValidSlug(slug: string | undefined): slug is string {
  return typeof slug === "string" && VALID_SLUGS.has(slug);
}

export function hashIp(ip: string, siteId?: string): string {
  const secret =
    (typeof Netlify !== "undefined" ? Netlify.env.get("REVIEW_IP_SECRET") : undefined) ||
    siteId ||
    "luckyxdev-product-store-v1";
  return createHmac("sha256", secret).update(ip).digest("hex").slice(0, 32);
}

export function sanitizeText(value: string, allowNewlines = false): string {
  const stripped = value
    .replace(/[<>]/g, "")
    .replace(allowNewlines ? /[\x00-\x09\x0B-\x1F\x7F]/g : /[\x00-\x1F\x7F]/g, "");
  return allowNewlines
    ? stripped.replace(/\r\n/g, "\n").trim()
    : stripped.replace(/\s+/g, " ").trim();
}

function getMetricsStore() {
  return getStore({ name: "product-metrics", consistency: "strong" });
}

function getReviewsStore() {
  return getStore({ name: "product-reviews", consistency: "strong" });
}

export async function getProductMetrics(slug: string): Promise<ProductMetrics> {
  const store = getMetricsStore();
  const [downloadsRes, usersRes] = await Promise.all([
    store.list({ prefix: `downloads/${slug}/` }),
    store.list({ prefix: `users/${slug}/` }),
  ]);

  return {
    totalDownloads: downloadsRes.blobs.length,
    totalUsers: usersRes.blobs.length,
  };
}

export async function ensureUniqueUser(slug: string, ipHash: string): Promise<void> {
  const store = getMetricsStore();
  await store.set(`users/${slug}/${ipHash}`, "1", { onlyIfNew: true });
}

export async function recordDownload(slug: string, ipHash: string): Promise<ProductMetrics> {
  const store = getMetricsStore();
  const cooldownKey = `cooldown/${slug}/${ipHash}`;
  const now = Date.now();

  let allowCount = true;
  const lastRaw = await store.get(cooldownKey);
  if (lastRaw) {
    const lastTs = Number(lastRaw);
    if (Number.isFinite(lastTs) && now - lastTs < DOWNLOAD_COOLDOWN_MS) {
      allowCount = false;
    }
  }

  await store.set(`users/${slug}/${ipHash}`, "1", { onlyIfNew: true });

  if (allowCount) {
    await Promise.all([
      store.set(cooldownKey, String(now)),
      store.set(`downloads/${slug}/${now}-${randomUUID()}`, "1", { onlyIfNew: true }),
    ]);
  }

  return getProductMetrics(slug);
}

export async function listProductReviews(
  slug: string,
  callerIpHash: string
): Promise<{ reviews: PublicReview[]; reviewCount: number; averageRating: number | null }> {
  const store = getReviewsStore();
  const prefix = `reviews/${slug}/`;
  const ownerKey = `${prefix}${callerIpHash}`;
  const { blobs } = await store.list({ prefix });

  if (blobs.length === 0) {
    return { reviews: [], reviewCount: 0, averageRating: null };
  }

  const entries = await Promise.all(
    blobs.map(async (b) => {
      const data = (await store.get(b.key, { type: "json" })) as StoredReview | null;
      if (!data) return null;
      return {
        ...data,
        isOwner: b.key === ownerKey,
      } satisfies PublicReview;
    })
  );

  const valid = entries
    .filter((item): item is PublicReview => item !== null)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const reviewCount = valid.length;
  const averageRating =
    reviewCount > 0
      ? Number((valid.reduce((sum, r) => sum + r.rating, 0) / reviewCount).toFixed(1))
      : null;

  return { reviews: valid, reviewCount, averageRating };
}

export async function createReview(
  slug: string,
  callerIpHash: string,
  input: { name: string; rating: number; comment: string }
): Promise<{ ok: true; review: PublicReview } | { ok: false; conflict: boolean }> {
  const store = getReviewsStore();
  const key = `reviews/${slug}/${callerIpHash}`;
  const now = new Date().toISOString();

  const review: StoredReview = {
    id: randomUUID(),
    name: input.name,
    rating: input.rating,
    comment: input.comment,
    createdAt: now,
    updatedAt: now,
  };

  const { modified } = await store.setJSON(key, review, { onlyIfNew: true });
  if (!modified) {
    return { ok: false, conflict: true };
  }

  await ensureUniqueUser(slug, callerIpHash);

  return { ok: true, review: { ...review, isOwner: true } };
}

export async function updateReview(
  slug: string,
  callerIpHash: string,
  input: { id: string; rating: number; comment: string }
): Promise<{ ok: true; review: PublicReview } | { ok: false; status: number }> {
  const store = getReviewsStore();
  const key = `reviews/${slug}/${callerIpHash}`;
  const entry = await store.getWithMetadata(key, { type: "json" });

  if (!entry || !entry.data) {
    return { ok: false, status: 403 };
  }

  const existing = entry.data as StoredReview;
  if (existing.id !== input.id) {
    return { ok: false, status: 403 };
  }

  const updated: StoredReview = {
    ...existing,
    rating: input.rating,
    comment: input.comment,
    updatedAt: new Date().toISOString(),
  };

  const { modified } = await store.setJSON(key, updated, { onlyIfMatch: entry.etag });
  if (!modified) {
    return { ok: false, status: 409 };
  }

  return { ok: true, review: { ...updated, isOwner: true } };
}

export async function deleteReview(
  slug: string,
  callerIpHash: string,
  id: string
): Promise<{ ok: true } | { ok: false; status: number }> {
  const store = getReviewsStore();
  const key = `reviews/${slug}/${callerIpHash}`;
  const existing = (await store.get(key, { type: "json" })) as StoredReview | null;

  if (!existing || existing.id !== id) {
    return { ok: false, status: 403 };
  }

  await store.delete(key);
  return { ok: true };
}
