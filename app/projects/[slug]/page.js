import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectWriteup } from "../../../lib/content";
import { PROJECTS, STATUS_LABEL } from "../data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.desc } : {};
}

const hostOf = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default async function Project({ params }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const doc = getProjectWriteup(slug);

  return (
    <div className="single">
      <p className="tiny"><Link href="/projects">« Back to all projects</Link></p>
      <h1 className="page-title">{p.name}</h1>

      <div className="box">
        <div className="box-title">Project info</div>
        <table className="kv">
          <tbody>
            <tr><th>Status</th><td><span className={`status ${p.status}`}>{STATUS_LABEL[p.status]}</span></td></tr>
            {p.started && <tr><th>Started</th><td>{p.started}</td></tr>}
            {p.builtWith && <tr><th>Built with</th><td>{p.builtWith}</td></tr>}
            {p.mood && <tr><th>Mood</th><td>{p.mood}</td></tr>}
            {p.link && <tr><th>Website</th><td><a href={p.link}>{hostOf(p.link)}</a></td></tr>}
            {p.source && <tr><th>Source</th><td><a href={p.source} target="_blank" rel="noopener noreferrer">GitHub</a></td></tr>}
          </tbody>
        </table>
      </div>

      <div className="box">
        <div className="box-title">The write-up</div>
        <div className="box-body">
          {doc ? (
            <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
          ) : (
            <p>{p.desc} A full write-up is coming soon.</p>
          )}
        </div>
      </div>
    </div>
  );
}
