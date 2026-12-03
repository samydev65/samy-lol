import { SOCIALS, YOUTUBE_CHANNEL_ID } from "../../lib/site";

export const metadata = { title: "Videos", description: "Walkthroughs and demos of my projects." };
export const revalidate = 3600; // check YouTube for new uploads every hour

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

// Newest uploads from the channel's public feed (no API key needed).
async function getVideos() {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const xml = await res.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, 12).map(([, e]) => ({
      id: e.match(/<yt:videoId>([^<]+)/)?.[1],
      title: decode(e.match(/<title>([^<]*)/)?.[1] ?? "Untitled"),
      date: e.match(/<published>([^<]+)/)?.[1]?.slice(0, 10),
    })).filter((v) => v.id);
  } catch {
    return null;
  }
}

const channelUrl = SOCIALS.find(([l]) => l === "YouTube")?.[1];

export default async function Videos() {
  const videos = await getVideos();
  const list = videos?.length ? videos : null;

  return (
    <div className="single" style={{ maxWidth: 900 }}>
      <h1 className="page-title">Videos <small>· new uploads show up here automatically</small></h1>
      <p>
        Walkthroughs and demos of my projects. Subscribe on my{" "}
        <a href={channelUrl} target="_blank" rel="noopener noreferrer">YouTube channel</a>!
      </p>

      <div className="gallery">
        {list
          ? list.map((v) => (
              <div className="box" key={v.id}>
                <div className="box-title"><span>{v.title}</span></div>
                <div className="video-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                {v.date && <div className="box-body tiny muted">Posted {v.date}</div>}
              </div>
            ))
          : [1, 2, 3].map((n) => (
              <div className="box" key={n}>
                <div className="box-title">Coming soon</div>
                <div className="video-frame">No video yet</div>
              </div>
            ))}
      </div>
    </div>
  );
}
