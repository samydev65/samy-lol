import Link from "next/link";
import { formatDate, getPosts } from "../../lib/content";
import { DISPLAY_NAME, MOOD } from "../../lib/site";

export const metadata = { title: "Blog", description: "Posts and notes about what I'm building and learning." };

export default function Blog() {
  const posts = getPosts();
  return (
    <div className="single">
      <h1 className="page-title">{DISPLAY_NAME}&apos;s Blog <small>· newest first</small></h1>
      {posts.length === 0 && <p className="muted">No posts yet.</p>}
      {posts.map((p) => (
        <div className="box" key={p.slug}>
          <div className="box-title">{formatDate(p.meta.date)}</div>
          <div className="box-body">
            <h2 className="entry-title"><Link href={`/blog/${p.slug}`}>{p.meta.title}</Link></h2>
            {p.meta.summary && <p>{p.meta.summary}</p>}
            <div className="entry-foot">
              Current mood: {p.meta.mood || MOOD} · <Link href={`/blog/${p.slug}`}>Read more »</Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
