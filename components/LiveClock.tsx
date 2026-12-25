"use client";

import { useEffect, useState } from "react";

export default function LiveClock() {
  const [timeString, setTimeString] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const tick = () => {
      setTimeString(`${formatter.format(new Date())} IST`);
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span
      suppressHydrationWarning
      className="inline-block min-w-[12ch] tabular-nums font-mono-label"
    >
      {timeString ? (
        timeString
      ) : (
        <span className="opacity-0 select-none" aria-hidden="true">
          00:00:00 IST
        </span>
      )}
    </span>
  );
}
