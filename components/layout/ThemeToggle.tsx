"use client";

import { useSyncExternalStore } from "react";
import GlassButton from "@/components/ui/GlassButton";

const themeChange = "portfolio-theme-change";

function subscribe(onChange: () => void) {
  window.addEventListener(themeChange, onChange);
  return () => window.removeEventListener(themeChange, onChange);
}

function isDark() {
  return document.documentElement.dataset.theme === "dark";
}

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  function toggleTheme() {
    const theme = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The current page can still switch themes when storage is unavailable.
    }
    window.dispatchEvent(new Event(themeChange));
  }

  return (
    <GlassButton variant="icon" aria-label="Dark mode" aria-pressed={dark} onClick={toggleTheme}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="theme-toggle-moon">
        <path d="M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" className="theme-toggle-sun">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
      </svg>
    </GlassButton>
  );
}
