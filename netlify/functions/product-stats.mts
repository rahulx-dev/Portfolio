import type { Config, Context } from "@netlify/functions";
import {
  VALID_SLUGS,
  getProductMetrics,
  listProductReviews,
  hashIp,
  JSON_HEADERS,
  type ProductStatsSummary,
} from "../lib/productStore";

export default async function handler(req: Request, context: Context) {
  if (req.method !== "GET") {
    return new Response(JSON.stringify({ error: "Method not allowed." }), {
      status: 405,
      headers: JSON_HEADERS,
    });
  }

  try {
    const callerIpHash = hashIp(context.ip || "unknown", context.site?.id);
    const entries = await Promise.all(
      Array.from(VALID_SLUGS).map(async (slug) => {
        const [metrics, reviewData] = await Promise.all([
          getProductMetrics(slug),
          listProductReviews(slug, callerIpHash),
        ]);
        const summary: ProductStatsSummary = {
          ...metrics,
          reviewCount: reviewData.reviewCount,
          averageRating: reviewData.averageRating,
        };
        return [slug, summary] as const;
      })
    );

    return new Response(JSON.stringify({ stats: Object.fromEntries(entries) }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify({ error: "Unable to load stats." }), {
      status: 503,
      headers: JSON_HEADERS,
    });
  }
}

export const config: Config = {
  path: "/api/products/stats",
  method: ["GET"],
};
