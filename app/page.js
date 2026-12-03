import Link from "next/link";
import Avatar from "../components/Avatar";
import Popup from "../components/Popup";
import ContactBox from "../components/ContactBox";
import VisitorBadge from "../components/VisitorBadge";
import { PROJECTS, STATUS_LABEL } from "./projects/data";
import {
  DISPLAY_NAME, EMAIL, INTERESTS, LAST_EDITED, LOCATION, MOOD, NOW, SITE_URL, SOCIALS,
} from "../lib/site";
import { formatDate, getPosts } from "../lib/content";
import { GITHUB_USER, LANG_COLORS, getGithubStats } from "../lib/github";

export const revalidate = 3600; // refresh the GitHub section hourly

// Add new entries to the TOP of this list.
const NEWS = [
  ["3 December 2026", "New look! Webcore desktop with real windows, browser tabs, apps (Terminal, Music, Notes) and a low-poly me."],
  ["1 December 2026", "Profile layout, a profile song and a Top 8."],
  ["19 November 2026", "Added a blog, project pages, search and dark mode."],
  ["18 November 2026", "Redesigned the site."],
  ["17 November 2026", "Launched samy.lol."],
];

const ago = (iso) => {
  const days = Math.floor((Date.now() - new Date(iso)) / 86400000);
  return days <= 0 ? "today" : days === 1 ? "yesterday" : days < 30 ? `${days} days ago` : formatDate(iso.slice(0, 10));
};

export default async function Home() {
  const github = await getGithubStats();
  const posts = getPosts().slice(0, 4);
  const langTotal = github?.languages.reduce((s, [, n]) => s + n, 0) || 0;

  return (
    <div className="profile">
      <Popup />
      {/* vertical tabs down the right edge */}
      <nav className="side-tabs" aria-label="Jump to section">
        <a href="#interests">Interests</a>
        <a href="#links">Links</a>
      </nav>

      {/* ================= LEFT COLUMN ================= */}
      <div className="col-left">
        <h1 className="profile-name">{DISPLAY_NAME}</h1>

        <div className="profile-card">
          <div className="profile-pic">
            <Avatar width={160} />
            <div className="tiny muted center">me.3d</div>
          </div>
          <div className="profile-info">
            <p>Computer engineering</p>
            <p>{LOCATION}</p>
            <p className="online"><span className="online-dot" /> Online</p>
            <p className="tiny">Last Login: {LAST_EDITED}</p>
          </div>
        </div>

        <p className="mood"><b>Mood:</b> {MOOD}</p>
        <p className="view-my">
          <b>View My:</b> <Link href="/projects">Projects</Link> | <Link href="/videos">Videos</Link> | <Link href="/blog">Blog</Link>
        </p>

        <VisitorBadge />

        <ContactBox name={DISPLAY_NAME} />

        <div className="box url-box">
          <div className="box-body">
            <b>{DISPLAY_NAME}&apos;s URL:</b><br />
            <a href={SITE_URL}>{SITE_URL}</a>
          </div>
        </div>

        <div className="box" id="interests">
          <div className="box-title">{DISPLAY_NAME}&apos;s Interests</div>
          <table className="kv">
            <tbody>
              {INTERESTS.map(([k, v]) => (
                <tr key={k}><th>{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="box" id="links">
          <div className="box-title">{DISPLAY_NAME}&apos;s Links</div>
          <table className="kv">
            <tbody>
              <tr><th>E-mail</th><td><a href={`mailto:${EMAIL}`}>{EMAIL}</a></td></tr>
              {SOCIALS.map(([label, href, text]) => (
                <tr key={label}><th>{label}</th><td><a href={href} target="_blank" rel="noopener noreferrer">{text}</a></td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="box">
          <div className="box-title">Recent Updates</div>
          <ul className="box-body updates">
            {NEWS.map(([d, t]) => <li key={d}><b>{d}:</b> {t}</li>)}
          </ul>
        </div>
      </div>

      {/* ================= RIGHT COLUMN ================= */}
      <div className="col-right">
        <div className="box">
          <div className="box-title">{DISPLAY_NAME}&apos;s Latest Blog Entries <Link href="/blog" className="box-more">[View Blog]</Link></div>
          <ul className="box-body entries">
            {posts.length === 0 && <li className="muted">No posts yet.</li>}
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`}>{p.meta.title}</Link>{" "}
                <span className="muted">({formatDate(p.meta.date)})</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="box">
          <div className="box-title">{DISPLAY_NAME}&apos;s Blurbs</div>
          <div className="box-body">
            <h3>About me:</h3>
            <p>
              I&apos;m <b>Sammy</b>. I&apos;m into computer engineering, especially cloud systems and AI.
              This is where I put my <Link href="/projects">projects</Link>, <Link href="/videos">videos</Link> and{" "}
              <Link href="/blog">blog posts</Link>, and I update it whenever I finish something new.
            </p>
            <p>
              I like working across the whole stack, from circuits and hardware up to web apps and the cloud.
            </p>
            <h3>What I&apos;m up to:</h3>
            <ul className="now">
              {NOW.map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}
            </ul>
            <h3>Get in touch:</h3>
            <p>
              If you&apos;re working on something interesting or want to build something together,{" "}
              <Link href="/contact">send me a message</Link>.
            </p>
          </div>
        </div>

        <div className="box">
          <div className="box-title">{DISPLAY_NAME}&apos;s Projects <Link href="/projects" className="box-more">[View All]</Link></div>
          <ul className="box-body entries">
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`}><b>{p.name}</b></Link>: {p.desc}{" "}
                <span className={`status ${p.status}`}>({STATUS_LABEL[p.status]})</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="box">
          <div className="box-title">{DISPLAY_NAME}&apos;s Code <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer" className="box-more">[GitHub]</a></div>
          <div className="box-body">
            {github ? (
              <>
                <div className="stat-row">
                  <div className="stat"><b>{github.total}</b><span>public repos</span></div>
                  <div className="stat"><b>{github.languages[0]?.[0] ?? "—"}</b><span>top language</span></div>
                  <div className="stat"><b>{github.lastPush ? ago(github.lastPush) : "—"}</b><span>last push</span></div>
                </div>
                {langTotal > 0 && (
                  <>
                    <div className="langbar" aria-hidden="true">
                      {github.languages.map(([lang, n]) => (
                        <span key={lang} style={{ width: `${(n / langTotal) * 100}%`, background: LANG_COLORS[lang] || "#8b949e" }} />
                      ))}
                    </div>
                    <div className="legend">
                      {github.languages.map(([lang, n]) => (
                        <span key={lang}><i style={{ background: LANG_COLORS[lang] || "#8b949e" }} />{lang} {Math.round((n / langTotal) * 100)}%</span>
                      ))}
                    </div>
                  </>
                )}
                <ul className="entries">
                  {github.repos.map((r) => (
                    <li key={r.id}>
                      <a href={r.html_url} target="_blank" rel="noopener noreferrer"><b>{r.name}</b></a>
                      {r.description ? ` – ${r.description}` : ""}{" "}
                      <span className="muted">(updated {ago(r.pushed_at)})</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="muted">GitHub stats couldn&apos;t be loaded right now.</p>
            )}
          </div>
        </div>


      </div>
    </div>
  );
}
