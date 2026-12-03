"use client";
import { useRef } from "react";
import { APPS, useOS } from "./Desktop";

const small = () => matchMedia("(max-width: 760px)").matches;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// A window you can drag by the title bar, resize from its edges and corner, and
// minimize / maximize / close. `flow` windows sit in the page (the main browser
// window); the rest float above it.
export default function Window({ id, flow = false, className = "", children }) {
  const { wins, act, activeId } = useOS();
  const w = wins[id];
  const app = APPS[id];
  const ref = useRef(null);
  const drag = useRef(null);
  const sizing = useRef(null);

  // ----- moving -----
  function down(e) {
    if (e.button !== 0 || e.target.closest("button") || w.max || small()) return;
    const box = ref.current.getBoundingClientRect();
    drag.current = { sx: e.clientX, sy: e.clientY, start: w.pos || (flow ? { x: 0, y: 0 } : { x: box.left, y: box.top }) };
    e.currentTarget.setPointerCapture(e.pointerId);
    act.focus(id);
  }
  function move(e) {
    const d = drag.current;
    if (!d) return;
    let x = d.start.x + e.clientX - d.sx;
    let y = d.start.y + e.clientY - d.sy;
    if (flow) y = Math.max(y, -10);
    else { x = clamp(x, -150, innerWidth - 120); y = clamp(y, 0, innerHeight - 70); }
    act.move(id, { x, y });
  }
  const up = () => { drag.current = null; };

  // ----- resizing (edge = "e", "s" or the top-right corner "ne") -----
  function sizeDown(e, edge) {
    if (e.button !== 0 || w.max || small()) return;
    e.stopPropagation();
    const box = ref.current.getBoundingClientRect();
    sizing.current = {
      edge, sx: e.clientX, sy: e.clientY, w: box.width, h: box.height, h0: w.size?.h ?? null,
      pos: w.pos || (flow ? { x: 0, y: 0 } : { x: box.left, y: box.top }),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    act.focus(id);
  }
  function sizeMove(e) {
    const s = sizing.current;
    if (!s) return;
    const [minW, minH] = app.min;
    const dx = e.clientX - s.sx;
    const dy = e.clientY - s.sy;
    const width = s.edge === "s" ? s.w : clamp(s.w + dx, minW, innerWidth - 8);
    let height = s.h0; // the side edge only changes the width
    let top = s.pos.y;
    if (s.edge === "s") height = clamp(s.h + dy, minH, innerHeight * 3);
    else if (s.edge === "ne") {
      // top-right corner: dragging up makes the window taller, keeping its bottom edge still
      height = clamp(s.h - dy, minH, innerHeight * 3);
      top = s.pos.y + (s.h - height);
    }
    // the browser window is centered, so keep its left edge still while it grows
    const pos = { x: flow ? s.pos.x + (width - s.w) / 2 : s.pos.x, y: top };
    act.resize(id, { w: Math.round(width), h: height == null ? null : Math.round(height) }, pos);
  }
  const sizeUp = () => { sizing.current = null; };
  const handle = (edge) => (
    <div
      className={`win-resize ${edge}`}
      onPointerDown={(e) => sizeDown(e, edge)}
      onPointerMove={sizeMove}
      onPointerUp={sizeUp}
      aria-hidden="true"
    />
  );

  let style = { zIndex: 10 + w.z };
  if (!w.max) {
    if (w.pos) {
      style = flow
        ? { ...style, transform: `translate(${w.pos.x}px, ${w.pos.y}px)` }
        : { ...style, left: w.pos.x, top: w.pos.y, right: "auto", bottom: "auto" };
    }
    if (w.size) style = { ...style, width: w.size.w, height: w.size.h ?? undefined, maxWidth: "none" };
  }

  return (
    <section
      ref={ref}
      className={`win ${flow ? "win-flow" : "win-float"} win-${id} ${w.max ? "maxed" : ""} ${w.size && !w.max ? "sized" : ""} ${activeId === id ? "" : "inactive"} ${className}`}
      hidden={!w.open || w.min}
      style={style}
      onPointerDown={() => act.focus(id)}
      aria-label={app.title}
    >
      <div className="win-title" onPointerDown={down} onPointerMove={move} onPointerUp={up} onDoubleClick={() => act.toggleMax(id)}>
        <span className="win-name"><span aria-hidden="true">{app.icon}</span> {app.title}</span>
        <span className="win-btns">
          <button type="button" className="win-btn" onClick={() => act.minimize(id)} aria-label="Minimize">_</button>
          <button type="button" className="win-btn" onClick={() => act.toggleMax(id)} aria-label={w.max ? "Restore" : "Maximize"}>{w.max ? "❐" : "▢"}</button>
          <button type="button" className="win-btn x" onClick={() => act.close(id)} aria-label="Close">✕</button>
        </span>
      </div>
      <div className="win-body">{children}</div>
      {!w.max && <>{handle("e")}{handle("s")}{handle("ne")}</>}
    </section>
  );
}
