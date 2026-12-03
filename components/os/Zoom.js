"use client";
import { useEffect, useState } from "react";

const STEPS = [0.5, 0.67, 0.75, 0.8, 0.9, 1, 1.1, 1.25, 1.5];

// Zoom control in the browser's status bar: shrinks or enlarges the web page inside
// the window (handy on small displays). Remembered in this browser.
export default function Zoom() {
  const [z, setZ] = useState(1);

  useEffect(() => {
    let saved = 1;
    try { saved = Number(localStorage.getItem("zoom")) || 1; } catch {}
    apply(STEPS.includes(saved) ? saved : 1);
  }, []);

  function apply(v) {
    setZ(v);
    document.documentElement.style.setProperty("--zoom", String(v));
    try { localStorage.setItem("zoom", String(v)); } catch {}
  }
  const step = (d) => {
    const i = STEPS.indexOf(z);
    apply(STEPS[Math.max(0, Math.min(STEPS.length - 1, i + d))]);
  };

  return (
    <span className="zoom">
      <button type="button" onClick={() => step(-1)} aria-label="Zoom out">−</button>
      <button type="button" className="zoom-val" onClick={() => apply(1)} title="Reset zoom">{Math.round(z * 100)}%</button>
      <button type="button" onClick={() => step(1)} aria-label="Zoom in">+</button>
    </span>
  );
}
