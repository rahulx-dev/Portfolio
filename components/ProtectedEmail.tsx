"use client";

import { useEffect, useState } from "react";

// Assembled client-side so static HTML crawlers never see the raw email string.
const LOCAL_CODES = [99, 111, 100, 101, 46, 114, 97, 104, 117, 108, 120];
const DOMAIN_CODES = [103, 109, 97, 105, 108, 46, 99, 111, 109];

function decode(codes: number[]): string {
  return String.fromCharCode(...codes);
}

interface ProtectedEmailProps {
  className?: string;
  label?: string;
}

export default function ProtectedEmail({ className = "", label }: ProtectedEmailProps) {
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setAddress(`${decode(LOCAL_CODES)}@${decode(DOMAIN_CODES)}`);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  if (!address) {
    return (
      <span className={`${className} opacity-0 select-none`} aria-hidden="true">
        {label || "contact"}
      </span>
    );
  }

  return (
    <a href={`mailto:${address}`} className={className}>
      {label || address}
    </a>
  );
}
