"use client";
import { useRouter } from "next/navigation";
import { useOS } from "./Desktop";

// Shortcuts on the desktop. Apps open their window; pages open in the browser.
const ICONS = [
  ["app", "browser", "🌐", "samy.lol"],
  ["app", "terminal", "💻", "Terminal"],
  ["app", "music", "💿", "Music"],
  ["app", "notes", "📝", "now.txt"],
  ["app", "resume", "📄", "resume.txt"],
  ["app", "github", "🐙", "GitHub"],
  ["app", "paint", "🎨", "Paint"],
  ["app", "snake", "🐍", "Snake"],
  ["page", "/projects", "💾", "My Projects"],
  ["page", "/videos", "📼", "Videos"],
  ["page", "/blog", "📰", "Blog"],
  ["page", "/about", "👤", "About Me"],
  ["page", "/contact", "✉️", "Contact"],
];

export default function DesktopIcons() {
  const router = useRouter();
  const { wins, act } = useOS();
  // on small screens the icons only show when the browser is closed or minimized
  const browserHidden = !wins.browser.open || wins.browser.min;

  function go(kind, target) {
    if (kind === "app") return act.open(target);
    act.open("browser");
    router.push(target);
  }

  return (
    <nav className={`desktop-icons ${browserHidden ? "show" : ""}`} aria-label="Desktop">
      {ICONS.map(([kind, target, icon, label]) => (
        <button key={target} type="button" className="desk-icon" onClick={() => go(kind, target)}>
          <span className="desk-glyph" aria-hidden="true">{icon}</span>
          <span className="desk-label">{label}</span>
        </button>
      ))}
    </nav>
  );
}
