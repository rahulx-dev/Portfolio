"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const ROLES = [
  "Web Developer",
  "Android App Developer",
  "MERN Stack Developer",
];

export default function TypedRoles() {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;

    let fadeTimer: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      setFading(true);
      fadeTimer = setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        setFading(false);
      }, 220);
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(fadeTimer);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <div className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest uppercase">
        Android &amp; Web App Developer
      </div>
    );
  }

  return (
    <div
      className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest uppercase flex items-center min-h-[24px]"
      aria-label="Role"
    >
      <span
        className={`inline-block transition-all duration-200 ease-out ${
          fading ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
        }`}
      >
        {ROLES[roleIndex]}
      </span>
    </div>
  );
}
