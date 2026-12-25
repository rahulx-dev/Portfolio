"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface SectionHeaderProps {
  id?: string;
  number: string;
  label: string;
  title: string;
  actionHref?: string;
  actionLabel?: string;
}

export default function SectionHeader({
  id,
  number,
  label,
  title,
  actionHref,
  actionLabel,
}: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const idRaf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(idRaf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-40px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="mb-8 sm:mb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
        <div>
          <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-2.5 flex items-center gap-2.5">
            <span>{number}</span>
            <span className="text-[#525252]" aria-hidden="true">/</span>
            <span>{label}</span>
          </p>
          <h2
            id={id}
            className="font-heading text-[clamp(2.1rem,5vw,3.75rem)] font-bold text-white tracking-tight leading-none uppercase"
          >
            {title}
          </h2>
        </div>

        {actionHref && actionLabel && (
          <Link
            href={actionHref}
            className="nav-link font-mono-label text-xs sm:text-[13px] text-[#C8C8C8] hover:text-[#A3E635] transition-colors self-start sm:self-auto mb-1 min-h-[44px] inline-flex items-center"
          >
            {actionLabel}
          </Link>
        )}
      </div>

      <div className="w-full h-px bg-[#1C1C1C] overflow-hidden">
        <div
          className="w-full h-full bg-[#262626] origin-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: visible ? "scaleX(1)" : "scaleX(0)",
          }}
        />
      </div>
    </div>
  );
}
