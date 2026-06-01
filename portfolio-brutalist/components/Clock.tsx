"use client";

import { useEffect, useState } from "react";

/** Bottom-corner live clock in the visitor's local time. */
export function Clock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`font-mono tabular-nums ${className}`} suppressHydrationWarning>
      {time || "--:--:--"}
    </span>
  );
}
