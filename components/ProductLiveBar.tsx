"use client";

import { useEffect, useState } from "react";

interface LiveSummary {
  totalDownloads: number | null;
  totalUsers: number | null;
  reviewCount: number | null;
  averageRating: number | null;
}

export default function ProductLiveBar({ slug }: { slug: string }) {
  const [stats, setStats] = useState<LiveSummary>({
    totalDownloads: null,
    totalUsers: null,
    reviewCount: null,
    averageRating: null,
  });

  useEffect(() => {
    const onSynced = (e: Event) => {
      const detail = (e as CustomEvent<LiveSummary & { slug: string }>).detail;
      if (!detail || detail.slug !== slug) return;
      setStats({
        totalDownloads: detail.totalDownloads,
        totalUsers: detail.totalUsers,
        reviewCount: detail.reviewCount,
        averageRating: detail.averageRating,
      });
    };

    const onStatsUpdated = (e: Event) => {
      const detail = (
        e as CustomEvent<{ slug: string; totalDownloads: number; totalUsers: number }>
      ).detail;
      if (!detail || detail.slug !== slug) return;
      setStats((prev) => ({
        ...prev,
        totalDownloads: detail.totalDownloads,
        totalUsers: detail.totalUsers,
      }));
    };

    const onDownloadClicked = (e: Event) => {
      const detail = (e as CustomEvent<{ slug: string }>).detail;
      if (!detail || detail.slug !== slug) return;
      setStats((prev) => ({
        ...prev,
        totalDownloads: prev.totalDownloads !== null ? prev.totalDownloads + 1 : prev.totalDownloads,
      }));
    };

    window.addEventListener("product-community-synced", onSynced);
    window.addEventListener("product-stats-updated", onStatsUpdated);
    window.addEventListener("product-download-clicked", onDownloadClicked);

    return () => {
      window.removeEventListener("product-community-synced", onSynced);
      window.removeEventListener("product-stats-updated", onStatsUpdated);
      window.removeEventListener("product-download-clicked", onDownloadClicked);
    };
  }, [slug]);

  return (
    <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
      <div className="bg-[#141414] border border-[#262626] p-5 sm:p-6">
        <span className="font-mono-label text-[10px] sm:text-xs text-[#8F8F8F] tracking-widest block mb-2">
          TOTAL DOWNLOADS
        </span>
        <p className="font-heading text-2xl sm:text-4xl font-bold text-white tabular-nums">
          {stats.totalDownloads !== null ? stats.totalDownloads : "—"}
        </p>
      </div>

      <div className="bg-[#141414] border border-[#262626] p-5 sm:p-6">
        <span className="font-mono-label text-[10px] sm:text-xs text-[#8F8F8F] tracking-widest block mb-2">
          TOTAL USERS
        </span>
        <p className="font-heading text-2xl sm:text-4xl font-bold text-white tabular-nums">
          {stats.totalUsers !== null ? stats.totalUsers : "—"}
        </p>
      </div>

      <a
        href="#reviews"
        className="bg-[#141414] border border-[#262626] hover:border-[#A3E635] transition-colors p-5 sm:p-6 block"
      >
        <span className="font-mono-label text-[10px] sm:text-xs text-[#8F8F8F] tracking-widest block mb-2">
          CUSTOMER REVIEWS
        </span>
        <p className="font-heading text-2xl sm:text-4xl font-bold text-[#A3E635] tabular-nums">
          {stats.reviewCount !== null
            ? stats.averageRating !== null
              ? `★ ${stats.averageRating} (${stats.reviewCount})`
              : stats.reviewCount
            : "—"}
        </p>
      </a>
    </div>
  );
}
