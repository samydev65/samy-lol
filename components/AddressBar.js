"use client";
import { usePathname, useRouter } from "next/navigation";

// The old-browser address bar at the top of the window. It shows the page you're on;
// the arrows go back/forward and "Go" reloads.
export default function AddressBar() {
  const path = usePathname();
  const router = useRouter();
  return (
    <div className="addressbar">
      <button type="button" className="tool-btn" onClick={() => router.back()} aria-label="Back">◀ Back</button>
      <button type="button" className="tool-btn" onClick={() => router.forward()} aria-label="Forward">▶</button>
      <button type="button" className="tool-btn" onClick={() => router.refresh()} aria-label="Refresh">⟳</button>
      <span className="addr-label">Address</span>
      <div className="addr-field">
        <span aria-hidden="true">🌐</span>
        <span className="addr-url">http://samy.lol{path === "/" ? "/" : path}</span>
      </div>
      <button type="button" className="tool-btn go" onClick={() => router.refresh()}>Go</button>
    </div>
  );
}
