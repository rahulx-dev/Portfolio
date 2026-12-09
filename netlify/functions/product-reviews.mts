import type { Config, Context } from "@netlify/functions";
import { z } from "zod";
import {
  isValidSlug,
  hashIp,
  sanitizeText,
  getProductMetrics,
  listProductReviews,
  createReview,
  updateReview,
  deleteReview,
  JSON_HEADERS,
} from "../lib/productStore";

const MAX_BODY_BYTES = 4096;
const MIN_SUBMIT_MS = 1500;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;

const createSchema = z.object({
  name: z
    .string()
    .transform((v) => sanitizeText(v))
    .pipe(z.string().min(2, "Name must be at least 2 characters.").max(50, "Keep name under 50 characters.")),
  rating: z.number().int().min(1).max(5),
  comment: z
    .string()
    .transform((v) => sanitizeText(v, true))
    .pipe(
      z
        .string()
        .min(20, "Review must be at least 20 characters.")
        .max(500, "Keep review under 500 characters.")
    ),
  botField: z.string().max(100).optional().default(""),
  startedAt: z.number().finite(),
});

const updateSchema = z.object({
  id: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  comment: z
    .string()
    .transform((v) => sanitizeText(v, true))
    .pipe(
      z
        .string()
        .min(20, "Review must be at least 20 characters.")
        .max(500, "Keep review under 500 characters.")
    ),
});

const deleteSchema = z.object({
  id: z.string().uuid(),
});

function jsonResponse(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), { status, headers: JSON_HEADERS });
}

async function parseBody(req: Request): Promise<unknown | null> {
  const ct = req.headers.get("content-type") || "";
  if (!ct.includes("application/json")) return null;
  const raw = await req.text();
  if (!raw || raw.length > MAX_BODY_BYTES) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default async function handler(req: Request, context: Context) {
  const slug = context.params?.slug;
  if (!isValidSlug(slug)) {
    return jsonResponse({ error: "Unknown product." }, 404);
  }

  const callerIpHash = hashIp(context.ip || "unknown", context.site?.id);

  try {
    if (req.method === "GET") {
      const [metrics, reviewData] = await Promise.all([
        getProductMetrics(slug),
        listProductReviews(slug, callerIpHash),
      ]);
      return jsonResponse({ ...metrics, ...reviewData }, 200);
    }

    const body = await parseBody(req);
    if (!body) {
      return jsonResponse({ error: "Invalid request." }, 400);
    }

    if (req.method === "POST") {
      if (typeof body === "object" && body !== null && "botField" in body) {
        const bot = (body as { botField?: unknown }).botField;
        if (typeof bot === "string" && bot.trim().length > 0) {
          return jsonResponse({ ok: true }, 200);
        }
      }

      const parsed = createSchema.safeParse(body);
      if (!parsed.success) {
        const msg = parsed.error.issues[0]?.message || "Please enter a valid review.";
        return jsonResponse({ error: msg }, 400);
      }

      const elapsed = Date.now() - parsed.data.startedAt;
      if (elapsed < MIN_SUBMIT_MS || elapsed > MAX_FORM_AGE_MS) {
        return jsonResponse({ error: "Please wait a moment before submitting." }, 400);
      }

      const result = await createReview(slug, callerIpHash, {
        name: parsed.data.name,
        rating: parsed.data.rating,
        comment: parsed.data.comment,
      });

      if (!result.ok) {
        return jsonResponse(
          { error: "Only 1 review per IP is allowed. You can edit or delete your existing review." },
          409
        );
      }

      const [metrics, reviewData] = await Promise.all([
        getProductMetrics(slug),
        listProductReviews(slug, callerIpHash),
      ]);
      return jsonResponse({ review: result.review, ...metrics, ...reviewData }, 201);
    }

    if (req.method === "PATCH") {
      const parsed = updateSchema.safeParse(body);
      if (!parsed.success) {
        const msg = parsed.error.issues[0]?.message || "Invalid review update.";
        return jsonResponse({ error: msg }, 400);
      }

      const result = await updateReview(slug, callerIpHash, parsed.data);
      if (!result.ok) {
        return jsonResponse({ error: "You can only edit your own review." }, result.status);
      }

      const reviewData = await listProductReviews(slug, callerIpHash);
      return jsonResponse({ review: result.review, ...reviewData }, 200);
    }

    if (req.method === "DELETE") {
      const parsed = deleteSchema.safeParse(body);
      if (!parsed.success) {
        return jsonResponse({ error: "Invalid request." }, 400);
      }

      const result = await deleteReview(slug, callerIpHash, parsed.data.id);
      if (!result.ok) {
        return jsonResponse({ error: "You can only delete your own review." }, result.status);
      }

      const reviewData = await listProductReviews(slug, callerIpHash);
      return jsonResponse({ ok: true, ...reviewData }, 200);
    }

    return jsonResponse({ error: "Method not allowed." }, 405);
  } catch {
    return jsonResponse({ error: "Service temporarily unavailable." }, 503);
  }
}

export const config: Config = {
  path: "/api/products/:slug/reviews",
  method: ["GET", "POST", "PATCH", "DELETE"],
  rateLimit: {
    action: "rate_limit",
    aggregateBy: "ip",
    windowSize: 60,
    windowLimit: 20,
  },
};
