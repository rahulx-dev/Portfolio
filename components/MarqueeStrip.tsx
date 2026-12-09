"use client";

const ITEMS = ["ANDROID APPS", "WEB APPS", "OFFLINE-FIRST", "REAL PRODUCTS"];

function StripGroup() {
  return (
    <div className="flex items-center gap-6 pr-6 shrink-0">
      {ITEMS.map((label) => (
        <span key={label} className="inline-flex items-center gap-6 shrink-0">
          <span>{label}</span>
          <span className="text-[#A3E635]" aria-hidden="true">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function MarqueeStrip() {
  return (
    <div
      className="group w-full border-y border-[#262626] bg-[#0A0A0A] py-3.5 overflow-hidden select-none"
      aria-label="Capabilities ticker"
    >
      <div className="animate-marquee-strip group-hover:[animation-play-state:paused] font-mono-label text-xs sm:text-sm tracking-widest text-[#8F8F8F] uppercase whitespace-nowrap flex">
        <StripGroup />
        <StripGroup />
        <StripGroup />
        <StripGroup />
      </div>
    </div>
  );
}
