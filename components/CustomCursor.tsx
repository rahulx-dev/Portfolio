"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    const dot = dotRef.current;
    if (!dot) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let currentScale = 1;
    let targetScale = 1;
    let visible = false;
    let raf = 0;

    const interactiveSelector = "a, button, input, textarea, [data-cursor='interactive']";

    const tick = () => {
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;
      currentScale += (targetScale - currentScale) * 0.2;

      dot.style.transform = `translate3d(${currentX - 4}px, ${currentY - 4}px, 0) scale(${currentScale.toFixed(3)})`;
      dot.style.opacity = visible ? "1" : "0";

      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
      }
      const el = (e.target as HTMLElement | null)?.closest(interactiveSelector);
      targetScale = el ? 2.4 : 1;
    };

    const onLeave = () => {
      visible = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#A3E635] mix-blend-difference pointer-events-none z-[9998] opacity-0 transition-opacity duration-200 hidden md:block"
    />
  );
}
