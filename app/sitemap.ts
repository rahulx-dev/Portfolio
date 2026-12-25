import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://luckyxdev.me";
  const routes = [
    "",
    "/products",
    "/products/gym-management",
    "/products/sandip-chicken",
    "/products/arise",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-25"),
    changeFrequency: route === "" ? ("monthly" as const) : ("weekly" as const),
    priority:
      route === ""
        ? 1.0
        : route.startsWith("/products/")
        ? 0.8
        : 0.9,
  }));
}
