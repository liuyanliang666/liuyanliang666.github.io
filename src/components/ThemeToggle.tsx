"use client";

import { FaMoon, FaSun } from "react-icons/fa6";

/** Flips data-theme on <html> and remembers the choice (read back by the script in layout.tsx). */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("data-theme", next);
    } catch {
      // Storage can be unavailable (private mode); the switch still applies to this visit.
    }
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
    >
      <FaMoon className="icon-moon" aria-hidden />
      <FaSun className="icon-sun" aria-hidden />
    </button>
  );
}
