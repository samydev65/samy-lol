"use client";
import { useEffect, useRef, useState } from "react";
import { useOS } from "./Desktop";

export const WALLPAPERS = [
  ["theme", "Theme default"],
  ["clouds", "Pixel clouds"],
  ["sunset", "Sunset"],
  ["vapor", "Vapor grid"],
  ["stars", "Starfield"],
  ["teal", "Classic teal"],
];

export function setWallpaper(id) {
  if (id === "theme") delete document.documentElement.dataset.wall;
  else document.documentElement.dataset.wall = id;
  try { localStorage.setItem("wall", id); } catch {}
}

// Right-click (or long-press) the desktop for a menu to change the wallpaper.
// The saved wallpaper is applied before paint by the script in app/layout.js.
export default function Wallpaper() {
  const { act } = useOS();
  const [menu, setMenu] = useState(null);
  const [current, setCurrent] = useState("theme");
  const ref = useRef(null);

  useEffect(() => {
    setCurrent(document.documentElement.dataset.wall || "theme");
    const onMenu = (e) => {
      if (e.target.closest(".win, .taskbar, .popup, .ctx, a, button, input, textarea, canvas")) return;
      e.preventDefault();
      setMenu({ x: Math.min(e.clientX, innerWidth - 190), y: Math.min(e.clientY, innerHeight - 260) });
    };
    const close = (e) => { if (!ref.current?.contains(e.target)) setMenu(null); };
    const esc = (e) => { if (e.key === "Escape") setMenu(null); };
    document.addEventListener("contextmenu", onMenu);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("contextmenu", onMenu);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  if (!menu) return null;
  const pick = (id) => { setWallpaper(id); setCurrent(id); setMenu(null); };
  const open = (id) => { act.open(id); setMenu(null); };

  return (
    <div className="ctx" ref={ref} style={{ left: menu.x, top: menu.y }} role="menu">
      <div className="ctx-head">Wallpaper</div>
      {WALLPAPERS.map(([id, label]) => (
        <button key={id} type="button" role="menuitemradio" aria-checked={current === id} onClick={() => pick(id)}>
          <span className="ctx-check">{current === id ? "●" : ""}</span> {label}
        </button>
      ))}
      <hr />
      <button type="button" role="menuitem" onClick={() => open("terminal")}><span className="ctx-check" /> Open Terminal</button>
      <button type="button" role="menuitem" onClick={() => open("paint")}><span className="ctx-check" /> Open Paint</button>
    </div>
  );
}
