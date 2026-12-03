"use client";
import { useEffect, useState } from "react";

// "Profile Views": number of unique visitors (one per IP, IPs are only kept as a hash).
export default function VisitorBadge() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    fetch("/api/visit", { method: "POST" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setCount(d.count))
      .catch(() => {});
  }, []);

  const digits = String(count ?? 0).padStart(6, "0").split("");
  return (
    <div className="views" aria-live="polite">
      <span>Profile Views:</span>
      <span className="views-digits" aria-label={count === null ? "loading" : String(count)}>
        {digits.map((d, i) => <i key={i}>{count === null ? "-" : d}</i>)}
      </span>
    </div>
  );
}
