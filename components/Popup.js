"use client";
import { useEffect, useRef, useState } from "react";

// A fake old-school pop-up that shows up once per visit on the home page.
// Drag it by its title bar; OK or ✕ closes it.
export default function Popup() {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);
  const drag = useRef(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("popup") === "1"; } catch {}
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, []);

  function close() {
    setOpen(false);
    try { sessionStorage.setItem("popup", "1"); } catch {}
  }

  function down(e) {
    if (e.target.closest("button")) return;
    const box = e.currentTarget.parentElement.getBoundingClientRect();
    drag.current = { dx: e.clientX - box.left, dy: e.clientY - box.top };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag.current) return;
    setPos({
      x: Math.max(0, Math.min(innerWidth - 120, e.clientX - drag.current.dx)),
      y: Math.max(0, Math.min(innerHeight - 60, e.clientY - drag.current.dy)),
    });
  }
  const up = () => { drag.current = null; };

  if (!open) return null;
  return (
    <div
      className="popup win"
      role="alertdialog"
      aria-labelledby="popup-title"
      style={pos ? { left: pos.x, top: pos.y, transform: "none" } : undefined}
    >
      <div className="win-title" onPointerDown={down} onPointerMove={move} onPointerUp={up}>
        <span id="popup-title">samy.exe</span>
        <span className="win-btns"><button type="button" className="win-btn x" onClick={close} aria-label="Close">✕</button></span>
      </div>
      <div className="popup-body">
        <div className="popup-icon" aria-hidden="true">!</div>
        <div>
          <p><b>Welcome to samy.lol</b></p>
          <p>The Start menu has a terminal, a music player and every page.</p>
        </div>
      </div>
      <div className="popup-actions">
        <button type="button" className="button" onClick={close} autoFocus>OK</button>
        <button type="button" className="button" onClick={close}>Cancel</button>
      </div>
    </div>
  );
}
