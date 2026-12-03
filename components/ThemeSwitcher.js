"use client";
import { useEffect, useRef, useState } from "react";

// "Themes" menu: XP (blue sky), 98 (classic teal) or Night. Remembered in this browser only.
// (The saved layout is applied before the page paints by a tiny script in app/layout.js.)
export const THEMES = [
  ["xp", "XP Bliss", "#2a6fd6"],
  ["98", "Classic 98", "#008080"],
  ["night", "Night Mode", "#1a0f33"],
];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState("xp");
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "xp");
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  function pick(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch {}
    setTheme(t);
    setOpen(false);
  }

  return (
    <span className="layouts" ref={ref}>
      <button type="button" className="nav-link linkish" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        Themes ▾
      </button>
      {open && (
        <span className="layouts-menu" role="menu">
          {THEMES.map(([id, label, swatch]) => (
            <button key={id} type="button" role="menuitemradio" aria-checked={theme === id} onClick={() => pick(id)}>
              <i style={{ background: swatch }} /> {label} {theme === id ? "✓" : ""}
            </button>
          ))}
        </span>
      )}
    </span>
  );
}
