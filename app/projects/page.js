import Link from "next/link";
import { PROJECTS, STATUS_LABEL } from "./data";
import { DISPLAY_NAME } from "../../lib/site";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <div className="single">
      <h1 className="page-title">{DISPLAY_NAME}&apos;s Projects <small>· stuff I&apos;ve built or am building</small></h1>
      {PROJECTS.map((p) => (
        <div className="box" key={p.slug}>
          <div className="box-title">
            <span>{p.started}</span>
            <span className={`status ${p.status}`}>{STATUS_LABEL[p.status]}</span>
          </div>
          <div className="box-body">
            <h2 className="entry-title"><Link href={`/projects/${p.slug}`}>{p.name}</Link></h2>
            <p>{p.desc}</p>
            <div>{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            <div className="entry-foot">
              {p.mood && <>Mood: {p.mood} · </>}
              <Link href={`/projects/${p.slug}`}>Read more »</Link>
              {p.link && <> · <a href={p.link}>Live site</a></>}
              {p.source && <> · <a href={p.source} target="_blank" rel="noopener noreferrer">Code</a></>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
