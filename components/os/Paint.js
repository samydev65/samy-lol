"use client";
import { useEffect, useRef, useState } from "react";
import Window from "./Window";

const W = 640, H = 420;
const COLORS = [
  "#000000", "#808080", "#800000", "#808000", "#008000", "#008080", "#000080", "#800080",
  "#ffffff", "#c0c0c0", "#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff", "#ff00ff",
  "#8a5a2b", "#f2c6a8", "#ff8c00", "#2f3e5c",
];
const SIZES = [2, 5, 10, 20];

// A tiny paint program: pencil, eraser, bucket fill, colors, brush sizes, clear and save.
export default function Paint() {
  const canvas = useRef(null);
  const last = useRef(null);
  const [color, setColor] = useState("#000000");
  const [size, setSize] = useState(5);
  const [tool, setTool] = useState("pencil");

  useEffect(() => clear(), []);

  const ctx = () => canvas.current.getContext("2d");
  function clear() {
    const c = ctx();
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, W, H);
  }
  function point(e) {
    const box = canvas.current.getBoundingClientRect();
    return [((e.clientX - box.left) / box.width) * W, ((e.clientY - box.top) / box.height) * H];
  }
  function line(a, b) {
    const c = ctx();
    c.strokeStyle = tool === "eraser" ? "#ffffff" : color;
    c.lineWidth = tool === "eraser" ? size * 2 : size;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.lineTo(b[0], b[1]);
    c.stroke();
  }
  function fill([x, y]) {
    x = Math.floor(x); y = Math.floor(y);
    const c = ctx();
    const img = c.getImageData(0, 0, W, H);
    const d = img.data;
    const at = (px, py) => (py * W + px) * 4;
    const start = d.slice(at(x, y), at(x, y) + 4);
    const n = parseInt(color.slice(1), 16);
    const target = [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255];
    if (target.every((v, i) => v === start[i])) return;
    const same = (i) => Math.abs(d[i] - start[0]) + Math.abs(d[i + 1] - start[1]) + Math.abs(d[i + 2] - start[2]) < 40;
    const stack = [[x, y]];
    while (stack.length) {
      const [px, py] = stack.pop();
      if (px < 0 || py < 0 || px >= W || py >= H) continue;
      const i = at(px, py);
      if (!same(i)) continue;
      d[i] = target[0]; d[i + 1] = target[1]; d[i + 2] = target[2]; d[i + 3] = 255;
      stack.push([px + 1, py], [px - 1, py], [px, py + 1], [px, py - 1]);
    }
    c.putImageData(img, 0, 0);
  }

  function down(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = point(e);
    if (tool === "fill") return fill(p);
    last.current = p;
    line(p, p);
  }
  function move(e) {
    if (!last.current) return;
    const p = point(e);
    line(last.current, p);
    last.current = p;
  }
  const up = () => { last.current = null; };

  function save() {
    const a = document.createElement("a");
    a.download = "samy-lol-drawing.png";
    a.href = canvas.current.toDataURL("image/png");
    a.click();
  }

  return (
    <Window id="paint">
      <div className="paint">
        <div className="paint-tools">
          {[["pencil", "✏️", "Pencil"], ["eraser", "🧽", "Eraser"], ["fill", "🪣", "Fill"]].map(([id, icon, label]) => (
            <button key={id} type="button" className={`tool-btn ${tool === id ? "on" : ""}`} onClick={() => setTool(id)} title={label} aria-label={label} aria-pressed={tool === id}>{icon}</button>
          ))}
          <span className="paint-sep" />
          {SIZES.map((s) => (
            <button key={s} type="button" className={`tool-btn size ${size === s ? "on" : ""}`} onClick={() => setSize(s)} aria-label={`Brush size ${s}`} aria-pressed={size === s}>
              <i style={{ width: Math.min(s, 14), height: Math.min(s, 14) }} />
            </button>
          ))}
          <span className="paint-sep" />
          <button type="button" className="tool-btn" onClick={clear}>Clear</button>
          <button type="button" className="tool-btn" onClick={save}>Save PNG</button>
        </div>
        <div className="paint-canvas">
          <canvas
            ref={canvas}
            width={W}
            height={H}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            aria-label="Drawing canvas"
          />
        </div>
        <div className="paint-colors">
          <span className="paint-current" style={{ background: color }} aria-label={`Current color ${color}`} />
          {COLORS.map((c) => (
            <button key={c} type="button" className="swatch" style={{ background: c }} onClick={() => setColor(c)} aria-label={`Color ${c}`} />
          ))}
        </div>
      </div>
    </Window>
  );
}
