"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { PAGES } from "../Nav";
import { APPS, useOS } from "./Desktop";
import { EMAIL, SOCIALS } from "../../lib/site";

const PAGE_ICONS = { "/": "🏠", "/projects": "📁", "/videos": "📼", "/blog": "📰", "/about": "👤", "/contact": "✉️" };

// Taskbar along the bottom: Start menu (apps + pages), a button for every open
// window (click to switch / minimize) and a clock.
export default function Taskbar() {
  const path = usePathname();
  const router = useRouter();
  const { wins, act, activeId } = useOS();
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 10000);
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("click", close);
    return () => { clearInterval(id); document.removeEventListener("click", close); };
  }, []);

  useEffect(() => setOpen(false), [path]);

  function launch(id) {
    act.open(id);
    setOpen(false);
  }
  function goTo(e, href) {
    e.preventDefault();
    act.open("browser");
    router.push(href);
    setOpen(false);
  }
  function taskClick(id) {
    if (activeId === id) act.minimize(id);
    else act.open(id);
  }

  return (
    <div className="taskbar" ref={ref}>
      <button type="button" className={`start ${open ? "pressed" : ""}`} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="start-logo" aria-hidden="true"><i /><i /><i /><i /></span> start
      </button>

      {open && (
        <div className="start-menu" role="menu">
          <div className="start-side">samy.lol</div>
          <div className="start-items">
            <div className="start-head">Programs</div>
            {Object.entries(APPS).map(([id, app]) => (
              <button key={id} type="button" role="menuitem" onClick={() => launch(id)}>
                <span aria-hidden="true">{app.icon}</span> {app.short}
              </button>
            ))}
            <hr />
            <div className="start-head">Pages</div>
            {PAGES.map(([href, label]) => (
              <Link key={href} href={href} role="menuitem" onClick={(e) => goTo(e, href)}>
                <span aria-hidden="true">{PAGE_ICONS[href]}</span> {label}
              </Link>
            ))}
            <hr />
            {SOCIALS.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" role="menuitem">
                <span aria-hidden="true">🔗</span> {label}
              </a>
            ))}
            <a href={`mailto:${EMAIL}`} role="menuitem"><span aria-hidden="true">📧</span> E-mail</a>
          </div>
        </div>
      )}

      <div className="tasks">
        {Object.entries(APPS).filter(([id]) => wins[id].open).map(([id, app]) => (
          <button
            key={id}
            type="button"
            className={`task ${activeId === id ? "active" : ""}`}
            onClick={() => taskClick(id)}
            title={app.title}
          >
            <span aria-hidden="true">{app.icon}</span> <span className="task-name">{app.short}</span>
          </button>
        ))}
      </div>

      <div className="tray">
        <button type="button" className="tray-btn" onClick={() => act.open("music")} aria-label="Open music">🔊</button>
        <span aria-hidden="true">📶</span>
        <span className="clock">{time}</span>
      </div>
    </div>
  );
}
