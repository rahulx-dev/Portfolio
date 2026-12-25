"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function RedirectNotice({
  to,
  label,
}: {
  to: string;
  label: string;
}) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return (
    <section className="min-h-[60vh] max-w-4xl mx-auto px-6 sm:px-8 py-20 flex flex-col items-start justify-center">
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-3">
        REDIRECTING
      </p>
      <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight uppercase mb-4">
        Moved to {label}
      </h1>
      <p className="font-body text-base text-[#C8C8C8] mb-8">
        Projects and products have been merged into one directory. Taking you there now.
      </p>
      <Link
        href={to}
        className="inline-flex items-center justify-center min-h-[44px] px-7 py-2.5 bg-[#A3E635] hover:bg-white text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-wider rounded-full transition-colors"
      >
        CONTINUE TO {label.toUpperCase()} →
      </Link>
    </section>
  );
}
