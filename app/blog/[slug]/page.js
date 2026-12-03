import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, getPosts } from "../../../lib/content";
import { MOOD } from "../../../lib/site";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.summary,
    openGraph: { type: "article", title: post.meta.title, description: post.meta.summary },
  };
}

export default async function Post({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <div className="single">
      <p className="tiny"><Link href="/blog">« Back to all posts</Link></p>
      <div className="box">
        <div className="box-title">{formatDate(post.meta.date)}</div>
        <div className="box-body">
          <h1 className="entry-title" style={{ fontSize: 20 }}>{post.meta.title}</h1>
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
          <div className="entry-foot">
            Current mood: {post.meta.mood || MOOD} · <Link href="/contact">Send me a message</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
