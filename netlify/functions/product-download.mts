import type { Config, Context } from "@netlify/functions";
import {
  isValidSlug,
  hashIp,
  recordDownload,
  JSON_HEADERS,
} from "../lib/productStore";

export default async function handler(req: Request, context: Context) {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed." }), {
      status: 405,
      headers: JSON_HEADERS,
    });
  }

  const slug = context.params?.slug;
  if (!isValidSlug(slug)) {
    return new Response(JSON.stringify({ error: "Unknown product." }), {
      status: 404,
      headers: JSON_HEADERS,
    });
  }

  try {
    const callerIpHash = hashIp(context.ip || "unknown", context.site?.id);
    const metrics = await recordDownload(slug, callerIpHash);
    return new Response(JSON.stringify(metrics), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify({ error: "Unable to record download." }), {
      status: 503,
      headers: JSON_HEADERS,
    });
  }
}

export const config: Config = {
  path: "/api/products/:slug/download",
  method: ["POST"],
  rateLimit: {
    action: "rate_limit",
    aggregateBy: "ip",
    windowSize: 60,
    windowLimit: 20,
  },
};
