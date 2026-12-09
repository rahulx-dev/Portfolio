import type { Config, Context } from "@netlify/functions";
import { z } from "zod";

const MAX_BODY_BYTES = 8192;
const MIN_SUBMIT_MS = 2500;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 5;

const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function sanitizeText(value: string, allowNewlines = false): string {
  const stripped = value
    .replace(/[<>]/g, "")
    .replace(allowNewlines ? /[\x00-\x09\x0B-\x1F\x7F]/g : /[\x00-\x1F\x7F]/g, "");
  return allowNewlines
    ? stripped.replace(/\r\n/g, "\n").trim()
    : stripped.replace(/\s+/g, " ").trim();
}

const contactSchema = z.object({
  name: z
    .string()
    .transform((v) => sanitizeText(v))
    .pipe(z.string().min(2).max(80)),
  email: z
    .string()
    .transform((v) => sanitizeText(v).toLowerCase())
    .pipe(z.string().email().max(120)),
  details: z
    .string()
    .transform((v) => sanitizeText(v, true))
    .pipe(z.string().min(10).max(2000)),
  botField: z.string().max(200).optional().default(""),
  startedAt: z.number().finite(),
});

const JSON_HEADERS = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

function genericError(status = 400) {
  return new Response(
    JSON.stringify({ error: "Unable to send message right now." }),
    { status, headers: JSON_HEADERS }
  );
}

export default async function handler(req: Request, context: Context) {
  if (req.method !== "POST") {
    return genericError(405);
  }

  const contentType = req.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return genericError(400);
  }

  const ip = context.ip || "unknown";
  if (isRateLimited(ip)) {
    return genericError(429);
  }

  let rawBody: string;
  try {
    rawBody = await req.text();
  } catch {
    return genericError(400);
  }

  if (!rawBody || rawBody.length > MAX_BODY_BYTES) {
    return genericError(400);
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return genericError(400);
  }

  if (typeof json === "object" && json !== null && "botField" in json) {
    const rawBot = (json as { botField?: unknown }).botField;
    if (typeof rawBot === "string" && rawBot.trim().length > 0) {
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers: JSON_HEADERS });
    }
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return genericError(400);
  }

  const { name, email, details, botField, startedAt } = parsed.data;
  if (botField.trim().length > 0) {
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: JSON_HEADERS });
  }

  const elapsed = Date.now() - startedAt;
  if (elapsed < MIN_SUBMIT_MS || elapsed > MAX_FORM_AGE_MS) {
    return genericError(400);
  }

  const siteUrl = (context.site?.url || "https://luckyxdev.me").replace(/\/$/, "");
  const formBody = new URLSearchParams({
    "form-name": "contact",
    name,
    email,
    details,
  }).toString();

  try {
    const upstream = await fetch(`${siteUrl}/__forms.html`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formBody,
    });

    if (!upstream.ok) {
      return genericError(502);
    }

    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: JSON_HEADERS });
  } catch {
    return genericError(502);
  }
}

export const config: Config = {
  path: "/api/contact",
  method: ["POST"],
  rateLimit: {
    action: "rate_limit",
    aggregateBy: "ip",
    windowSize: 60,
    windowLimit: 5,
  },
};
