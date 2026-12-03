"use client";
import { useEffect, useId, useMemo, useRef } from "react";
import { AV_W, AV_H, avatarSVG } from "../lib/avatar";

// My low-poly profile picture. The eyes follow the mouse, the head tilts toward it,
// it blinks, and it glitches when you hover over it. With no mouse movement for a
// while (or on phones) it glances around on its own.
export default function Avatar({ width = 200, label = "Low-poly 3D drawing of me" }) {
  const ref = useRef(null);
  const id = "av" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const html = useMemo(() => avatarSVG(id), [id]);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const head = svg.querySelector(".av-head");
    const irises = svg.querySelectorAll(".av-iris");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, idle = 0, wander = 0;

    // x and y go from -1 to 1
    const look = (x, y) => {
      irises.forEach((g) => g.setAttribute("transform", `translate(${(x * 4.5).toFixed(2)} ${(y * 2).toFixed(2)})`));
      head.setAttribute("transform", `rotate(${(x * 4).toFixed(2)} 100 160) translate(${(x * 2).toFixed(2)} ${(y * 1.5).toFixed(2)})`);
    };

    const aim = (mx, my) => {
      const box = svg.getBoundingClientRect();
      if (!box.width || !box.height) return; // hidden (e.g. the browser window is minimized)
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height * 0.47;
      const clamp = (v) => Math.max(-1, Math.min(1, v));
      look(clamp((mx - cx) / (box.width * 2.2)), clamp((my - cy) / (box.height * 1.6)));
    };

    const glance = () => {
      look(Math.random() * 2 - 1, Math.random() * 1.4 - 0.7);
      wander = setTimeout(glance, 1500 + Math.random() * 2500);
    };
    const restartIdle = () => {
      clearTimeout(idle);
      clearTimeout(wander);
      if (!reduce) idle = setTimeout(glance, 4000);
    };

    const onMove = (e) => {
      const { clientX, clientY } = e.touches ? e.touches[0] : e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => aim(clientX, clientY));
      restartIdle();
    };
    const onLeave = () => { look(0, 0); restartIdle(); };

    addEventListener("mousemove", onMove, { passive: true });
    addEventListener("touchstart", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    restartIdle();
    return () => {
      removeEventListener("mousemove", onMove);
      removeEventListener("touchstart", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      clearTimeout(wander);
    };
  }, []);

  return (
    <svg
      ref={ref}
      className="avatar"
      viewBox={`0 0 ${AV_W} ${AV_H}`}
      width={width}
      height={(width * AV_H) / AV_W}
      role="img"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
