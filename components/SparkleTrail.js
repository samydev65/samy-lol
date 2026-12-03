"use client";
import { useEffect } from "react";

// Little stars that follow the mouse. Skipped on touch screens and for people who
// turned on "reduce motion" in their device settings.
const STARS = ["✦", "✧", "⋆", "★", "♡"];

export default function SparkleTrail() {
  useEffect(() => {
    if (matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    let last = 0;
    const onMove = (e) => {
      const now = performance.now();
      if (now - last < 45) return; // don't spawn too many
      last = now;
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = STARS[Math.floor(Math.random() * STARS.length)];
      s.style.left = `${e.clientX + (Math.random() * 14 - 7)}px`;
      s.style.top = `${e.clientY + (Math.random() * 14 - 7)}px`;
      s.style.setProperty("--drift", `${Math.random() * 30 - 15}px`);
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 800);
    };
    addEventListener("mousemove", onMove, { passive: true });
    return () => removeEventListener("mousemove", onMove);
  }, []);
  return null;
}
