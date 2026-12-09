import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { snappy } from "../lib/motion.js";

const query = "(prefers-color-scheme: light)";

function readSaved() {
  try {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function apply(theme) {
  const root = document.documentElement;
  // Ease colours across the switch instead of a hard brightness jump.
  root.classList.add("theme-switching");
  root.dataset.theme = theme;
  window.setTimeout(() => root.classList.remove("theme-switching"), 320);
}

/**
 * Light/dark switch. The initial theme is set before paint by
 * /theme-init.js; this only reflects it and changes it. Until someone picks a
 * theme, the site keeps following the system setting.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = (event) => {
      if (readSaved()) return;
      const next = event.matches ? "light" : "dark";
      apply(next);
      setTheme(next);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const dark = theme === "dark";

  function toggle() {
    const next = dark ? "light" : "dark";
    apply(next);
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked: the choice lasts for this page view only.
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="theme-toggle"
      onClick={toggle}
    >
      <span className="theme-track" aria-hidden="true">
        <motion.span
          className="theme-knob"
          initial={false}
          animate={{ x: dark ? 18 : 0 }}
          transition={snappy}
        >
          {dark ? (
            <svg viewBox="0 0 16 16" width="10" height="10">
              <path d="M10.5 1.5a6.5 6.5 0 1 0 4 11.6A5.5 5.5 0 0 1 10.5 1.5Z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="11" height="11">
              <circle cx="8" cy="8" r="3.2" fill="currentColor" />
              <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M8 1v1.6M8 13.4V15M1 8h1.6M13.4 8H15M3 3l1.1 1.1M11.9 11.9 13 13M3 13l1.1-1.1M11.9 4.1 13 3" />
              </g>
            </svg>
          )}
        </motion.span>
      </span>
    </button>
  );
}
