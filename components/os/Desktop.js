"use client";
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// The little "operating system": which windows are open, minimized or maximized,
// where they are, how big they are and which one is on top.

export const APPS = {
  browser: { title: "samy.lol – Web Explorer", short: "samy.lol", icon: "🌐", min: [360, 300] },
  terminal: { title: "Terminal", short: "Terminal", icon: "💻", min: [300, 200] },
  music: { title: "Music", short: "Music", icon: "💿", min: [260, 230] },
  notes: { title: "now.txt – Notes", short: "now.txt", icon: "📝", min: [240, 160] },
  resume: { title: "resume.txt", short: "Resume", icon: "📄", min: [300, 240] },
  github: { title: "GitHub Activity", short: "GitHub", icon: "🐙", min: [280, 220] },
  paint: { title: "untitled – Paint", short: "Paint", icon: "🎨", min: [320, 280] },
  snake: { title: "Snake", short: "Snake", icon: "🐍", min: [260, 300] },
};

const win = (open, z) => ({ open, min: false, max: false, z, pos: null, size: null });

// The site starts on a clean desktop with every window closed. The one exception is a
// direct link to a page (samy.lol/projects etc.): the browser opens so the page shows.
const start = (path) => {
  const wins = Object.fromEntries(Object.keys(APPS).map((id) => [id, win(false, 1)]));
  if (path && path !== "/") wins.browser = win(true, 2);
  return wins;
};

const OS = createContext(null);
export const useOS = () => useContext(OS);

export function DesktopProvider({ children }) {
  const path = usePathname();
  const [wins, setWins] = useState(() => start(path));
  const top = useRef(3);

  const patch = useCallback((id, change) => {
    setWins((w) => ({ ...w, [id]: { ...w[id], ...(typeof change === "function" ? change(w[id]) : change) } }));
  }, []);

  const act = useMemo(() => ({
    open: (id) => patch(id, { open: true, min: false, z: ++top.current }),
    focus: (id) => patch(id, (w) => (w.z === top.current ? {} : { z: ++top.current })),
    close: (id) => patch(id, { open: false, max: false }),
    minimize: (id) => patch(id, { min: true }),
    toggleMax: (id) => patch(id, (w) => ({ max: !w.max, z: ++top.current })),
    move: (id, pos) => patch(id, { pos }),
    resize: (id, size, pos) => patch(id, pos ? { size, pos } : { size }),
  }), [patch]);

  // the window on top that's actually visible
  const activeId = Object.entries(wins)
    .filter(([, w]) => w.open && !w.min)
    .sort((a, b) => b[1].z - a[1].z)[0]?.[0] ?? null;

  return <OS.Provider value={{ wins, act, activeId }}>{children}</OS.Provider>;
}
