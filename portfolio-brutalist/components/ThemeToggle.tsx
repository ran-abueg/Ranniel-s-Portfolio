"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [light, setLight] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLight(document.documentElement.classList.contains("light"));
  }, []);

  function toggle() {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={light}
      className="focusable group flex h-8 w-8 items-center justify-center rounded-full border border-line text-paper-muted transition-colors hover:border-accent/50 hover:text-paper"
    >
      {/* Avoid icon flicker before hydration */}
      {mounted && light ? (
        <Moon className="h-3.5 w-3.5" strokeWidth={1.6} />
      ) : (
        <Sun className="h-3.5 w-3.5" strokeWidth={1.6} />
      )}
      <span className={`sr-only ${className}`}>Toggle theme</span>
    </button>
  );
}
