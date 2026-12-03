import { getGithubStats, getRecentActivity, GITHUB_USER } from "../../../lib/github";

// Data for the GitHub app window: repo stats plus my latest public activity.
// GitHub responses are cached (activity for 2 minutes, stats for an hour).
export async function GET() {
  const [stats, activity] = await Promise.all([getGithubStats(), getRecentActivity()]);
  return Response.json(
    {
      user: GITHUB_USER,
      stats: stats && {
        total: stats.total,
        topLanguage: stats.languages[0]?.[0] ?? null,
        lastPush: stats.lastPush,
        repos: stats.repos.map((r) => ({ name: r.name, url: r.html_url, description: r.description, pushed: r.pushed_at })),
      },
      activity,
    },
    { headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600" } }
  );
}
