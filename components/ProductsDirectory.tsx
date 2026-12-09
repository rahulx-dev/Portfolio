"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import PhoneShot from "./PhoneShot";
import MagneticButton from "./MagneticButton";
import type { ProductItem } from "@/lib/data";

interface StatSummary {
  totalDownloads: number;
  totalUsers: number;
  reviewCount: number;
  averageRating: number | null;
}

export default function ProductsDirectory({ products }: { products: ProductItem[] }) {
  const [statsMap, setStatsMap] = useState<Record<string, StatSummary>>({});

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      try {
        const res = await fetch("/api/products/stats", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (active && json?.stats) {
          setStatsMap(json.stats);
        }
      } catch {
        // Keep placeholder dashes if offline/local
      }
    };

    loadStats();

    const onVisibility = () => {
      if (document.visibilityState === "visible") loadStats();
    };
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") loadStats();
    }, 20000);

    window.addEventListener("focus", loadStats);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener("focus", loadStats);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
      {products.map((product, index) => {
        const stats = statsMap[product.slug];
        return (
          <ScrollReveal key={product.id} delay={index * 0.1}>
            <div className="group relative bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:-translate-y-1 transition-all duration-300 p-8 sm:p-10 flex flex-col justify-between min-h-[560px] sm:min-h-[600px] overflow-hidden">
              <div className="flex items-start justify-between mb-8">
                <span className="font-mono-label text-xs text-[#8F8F8F] tracking-widest">
                  {product.type}
                </span>
                <span className="font-mono-label text-xs px-2.5 py-0.5 bg-[#0A0A0A] border border-[#262626] text-[#A3E635]">
                  {product.tag}
                </span>
              </div>

              <div className="w-full bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-6 sm:p-8 mb-8 overflow-hidden relative min-h-[300px] sm:min-h-[340px]">
                {product.slug === "gym-management" ? (
                  <PhoneShot
                    src="/shots/gym-1.jpg"
                    alt="Royal Gym Android app screen showing collected and pending fees"
                    className="w-[170px] sm:w-[190px] h-[300px] sm:h-[335px] group-hover:scale-[1.03]"
                    priority
                  />
                ) : (
                  <PhoneShot
                    teaserTitle="ARISE"
                    teaserSubtitle="IN DEVELOPMENT"
                    className="w-[170px] sm:w-[190px] h-[300px] sm:h-[335px] group-hover:scale-[1.03]"
                  />
                )}
              </div>

              <div>
                <Link href={`/products/${product.slug}`} className="block">
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white group-hover:text-[#A3E635] transition-colors mb-2 flex items-center justify-between">
                    <span>{product.name}</span>
                    <span
                      className="transition-transform duration-300 group-hover:translate-x-1.5 text-2xl sm:text-3xl"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </h2>
                </Link>

                <p className="font-body text-[#A3A3A3] text-sm sm:text-base mb-6">
                  {product.tagline}
                </p>

                <div className="grid grid-cols-3 gap-3 py-4 mb-6 border-y border-[#262626] font-mono-label">
                  <div>
                    <span className="block text-[10px] text-[#8F8F8F] mb-1">DOWNLOADS</span>
                    <span className="text-sm sm:text-base font-bold text-white tabular-nums">
                      {stats ? stats.totalDownloads : "—"}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#8F8F8F] mb-1">USERS</span>
                    <span className="text-sm sm:text-base font-bold text-white tabular-nums">
                      {stats ? stats.totalUsers : "—"}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#8F8F8F] mb-1">REVIEWS</span>
                    <span className="text-sm sm:text-base font-bold text-[#A3E635] tabular-nums">
                      {stats
                        ? stats.averageRating
                          ? `★ ${stats.averageRating} (${stats.reviewCount})`
                          : stats.reviewCount
                        : "—"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <MagneticButton>
                    <Link
                      href={`/products/${product.slug}`}
                      aria-label={`Open ${product.name} product page`}
                      className="inline-flex items-center justify-center min-h-[44px] px-8 py-3 bg-[#A3E635] text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-wider hover:bg-white transition-colors rounded-full"
                    >
                      GET ↗
                    </Link>
                  </MagneticButton>
                  <Link
                    href={`/products/${product.slug}#reviews`}
                    className="nav-link min-h-[44px] font-mono-label text-xs text-[#8F8F8F] hover:text-white transition-colors py-2"
                  >
                    REVIEWS →
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
