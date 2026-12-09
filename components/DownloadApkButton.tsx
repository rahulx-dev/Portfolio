"use client";

import MagneticButton from "./MagneticButton";

interface DownloadApkButtonProps {
  slug: string;
  href: string;
  label?: string;
  size?: "md" | "lg";
}

export default function DownloadApkButton({
  slug,
  href,
  label = "DOWNLOAD APK",
  size = "lg",
}: DownloadApkButtonProps) {
  const handleDownloadClick = () => {
    window.dispatchEvent(
      new CustomEvent("product-download-clicked", { detail: { slug } })
    );

    fetch(`/api/products/${slug}/download`, {
      method: "POST",
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.totalDownloads === "number") {
          window.dispatchEvent(
            new CustomEvent("product-stats-updated", {
              detail: {
                slug,
                totalDownloads: data.totalDownloads,
                totalUsers: data.totalUsers,
              },
            })
          );
        }
      })
      .catch(() => {
        // Download still proceeds normally if metrics request fails
      });
  };

  const sizeClass =
    size === "md"
      ? "min-h-[44px] px-8 py-2.5 text-xs tracking-wider"
      : "min-h-[48px] px-8 sm:px-10 py-3.5 text-xs sm:text-sm tracking-widest";

  return (
    <MagneticButton>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleDownloadClick}
        className={`group inline-flex items-center justify-center gap-2 bg-[#A3E635] text-[#0A0A0A] font-mono-label font-bold hover:bg-white transition-colors rounded-full ${sizeClass}`}
      >
        <span>{label}</span>
        <span
          className="transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        >
          ↗
        </span>
      </a>
    </MagneticButton>
  );
}
