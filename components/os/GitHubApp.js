"use client";
import { useCallback, useEffect, useState } from "react";
import Window from "./Window";
import { useOS } from "./Desktop";

const ago = (iso) => {
  if (!iso) return "";
  const s = Math.floor((Date.now() - new Date(iso)) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
};

// Live GitHub activity. Loads when the window opens and refreshes every 2 minutes
// while it's open.
export default function GitHubApp() {
  const { wins } = useOS();
  const visible = wins.github.open && !wins.github.min;
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/github");
      if (!res.ok) throw new Error();
      setData(await res.json());
      setError(false);
    } catch {
      setError(true);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!visible) return;
    load();
    const id = setInterval(load, 120000);
    return () => clearInterval(id);
  }, [visible, load]);

  const s = data?.stats;
  return (
    <Window id="github">
      <div className="gh">
        <div className="gh-head">
          <a href={`https://github.com/${data?.user ?? "samydev65"}`} target="_blank" rel="noopener noreferrer">
            <b>@{data?.user ?? "samydev65"}</b>
          </a>
          <button type="button" className="tool-btn" onClick={load} disabled={loading}>{loading ? "Loading…" : "⟳ Refresh"}</button>
        </div>
        {error && !data && <p className="muted">Couldn&apos;t reach GitHub right now.</p>}
        {s && (
          <div className="gh-stats">
            <span><b>{s.total}</b> {s.total === 1 ? "repo" : "repos"}</span>
            <span><b>{s.topLanguage ?? "—"}</b> top language</span>
            <span>last push <b>{ago(s.lastPush)}</b></span>
          </div>
        )}
        <div className="gh-section">Recent activity</div>
        <ul className="gh-feed">
          {data && !data.activity?.length && <li className="muted">No public activity yet.</li>}
          {data?.activity?.map((a, i) => (
            <li key={i}>
              <a href={a.url} target="_blank" rel="noopener noreferrer">{a.repo.split("/")[1] || a.repo}</a>{" "}
              <span>{a.text}</span>{a.times > 1 && <b> ×{a.times}</b>} <span className="muted">· {ago(a.date)}</span>
            </li>
          ))}
        </ul>
        {s?.repos?.length > 0 && (
          <>
            <div className="gh-section">Repositories</div>
            <ul className="gh-feed">
              {s.repos.map((r) => (
                <li key={r.name}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer">{r.name}</a>
                  {r.description ? ` – ${r.description}` : ""} <span className="muted">· {ago(r.pushed)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Window>
  );
}
