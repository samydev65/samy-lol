// Public GitHub data for the home page.
// Results are cached and refreshed at most once an hour.
// Optional: set GITHUB_TOKEN in Vercel (a token with no extra permissions) to avoid
// GitHub's limit of 60 requests an hour for anonymous visitors.
export const GITHUB_USER = "samydev65";

async function gh(path, revalidate = 3600) {
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "samy.lol",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      next: { revalidate },
    });
    return res.ok ? res.json() : null;
  } catch {
    return null;
  }
}

/** { repos, total, languages: [[name, count]], lastPush } or null */
export async function getGithubStats() {
  const repos = await gh(`/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`);
  if (!Array.isArray(repos)) return null;
  const own = repos.filter((r) => !r.fork && r.name !== GITHUB_USER); // skip the profile README repo
  const counts = {};
  for (const r of own) if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
  return {
    repos: own.slice(0, 5),
    total: own.length,
    languages: Object.entries(counts).sort((a, b) => b[1] - a[1]),
    lastPush: own[0]?.pushed_at ?? null,
  };
}

/** Recent public activity: [{ type, repo, text, date, url, times }] or null. Refreshed every 2 minutes. */
export async function getRecentActivity(count = 12) {
  const events = await gh(`/users/${GITHUB_USER}/events/public?per_page=30`, 120);
  if (!Array.isArray(events)) return null;
  const out = [];
  for (const e of events) {
    const repo = e.repo?.name ?? "";
    const url = `https://github.com/${repo}`;
    const p = e.payload || {};
    let text = null;
    if (e.type === "PushEvent") {
      const msgs = (p.commits || []).map((c) => c.message.split(/\r?\n/)[0]);
      text = msgs.length ? msgs.join(" · ") : `pushed to ${(p.ref || "").replace("refs/heads/", "") || "a branch"}`;
    } else if (e.type === "CreateEvent") text = p.ref_type === "repository" ? "created this repository" : `created ${p.ref_type} ${p.ref || ""}`.trim();
    else if (e.type === "WatchEvent") text = "starred this repository";
    else if (e.type === "ForkEvent") text = "forked this repository";
    else if (e.type === "PullRequestEvent") text = `${p.action} a pull request: ${p.pull_request?.title ?? ""}`;
    else if (e.type === "IssuesEvent") text = `${p.action} an issue: ${p.issue?.title ?? ""}`;
    else if (e.type === "ReleaseEvent") text = `released ${p.release?.tag_name ?? ""}`;
    if (!text) continue;
    // repeated events in a row (e.g. ten pushes to main) collapse into one line with a count
    const last = out[out.length - 1];
    if (last && last.repo === repo && last.text === text) { last.times += 1; continue; }
    if (out.length >= count) break;
    out.push({ type: e.type, repo, text, date: e.created_at, url, times: 1 });
  }
  return out;
}

// GitHub's own colors for common languages
export const LANG_COLORS = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", C: "#555555", "C++": "#f34b7d",
  Java: "#b07219", HTML: "#e34c26", CSS: "#563d7c", Go: "#00ADD8", Rust: "#dea584", Shell: "#89e051",
};
