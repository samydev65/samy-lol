"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { PAGES } from "../Nav";
import { useOS } from "./Desktop";

const MAX_TABS = 6;

const titleFor = (href) => {
  const page = PAGES.find(([h]) => h === href);
  if (page) return page[1];
  const last = href.split("/").filter(Boolean).pop() || "Home";
  return last.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
};

// Browser tabs: every page you visit opens in its own tab. Click a tab to switch,
// ✕ to close it, + for a new tab.
export default function BrowserTabs() {
  const path = usePathname();
  const router = useRouter();
  const { act } = useOS();
  const [tabs, setTabs] = useState([path]);

  useEffect(() => {
    setTabs((t) => {
      if (t.includes(path)) return t;
      const next = [...t, path];
      return next.length > MAX_TABS ? next.slice(next.length - MAX_TABS) : next;
    });
  }, [path]);

  // the page scrolls inside the browser window, so a new page starts at the top
  useEffect(() => {
    document.querySelector(".win-browser .viewport")?.scrollTo(0, 0);
  }, [path]);

  function close(e, href) {
    e.preventDefault();
    e.stopPropagation();
    const i = tabs.indexOf(href);
    const rest = tabs.filter((t) => t !== href);
    if (rest.length === 0) {
      // closing the last tab closes the browser, like a real one
      act.close("browser");
      setTabs([path]);
      return;
    }
    setTabs(rest);
    if (href === path) router.push(rest[Math.min(i, rest.length - 1)]);
  }

  return (
    <div className="tabstrip" role="tablist" aria-label="Open pages">
      {tabs.map((href) => (
        <div key={href} className={`tab ${href === path ? "active" : ""}`}>
          <Link href={href} role="tab" aria-selected={href === path} className="tab-link">
            <span className="tab-icon" aria-hidden="true">🌐</span>
            <span className="tab-title">{titleFor(href)}</span>
          </Link>
          <button type="button" className="tab-x" onClick={(e) => close(e, href)} aria-label={`Close ${titleFor(href)} tab`}>✕</button>
        </div>
      ))}
      <Link href="/" className="tab-new" aria-label="New tab">+</Link>
    </div>
  );
}
