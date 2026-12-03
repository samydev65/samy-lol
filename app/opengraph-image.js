import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

// The preview image shown when samy.lol is shared on Discord, iMessage, X, etc.
export const alt = "samy.lol, my personal homepage";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const sprite = fs.readFileSync(path.join(process.cwd(), "public", "me.png")).toString("base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", alignItems: "center",
          background: "linear-gradient(180deg, #1f63d4 0%, #8dc3f2 62%, #4f9e2c 62.5%, #3d8a22 100%)", padding: "60px 80px", gap: 70,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${sprite}`}
          width={352}
          height={440}
          style={{ border: "6px solid #0831d9", background: "#9fb7cf" }}
          alt=""
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 104, fontWeight: 900, color: "#ffd23f", textShadow: "6px 6px 0 #1a2a6c", fontStyle: "italic", paddingBottom: 10 }}>
            samy.lol
          </div>
          <div style={{ fontSize: 32, color: "#ffffff", marginTop: 18 }}>welcome to my corner of the web</div>
          <div style={{ fontSize: 40, color: "#ffffff", marginTop: 40, lineHeight: 1.3 }}>
            Projects, videos and notes on computer engineering, cloud and AI.
          </div>
        </div>
      </div>
    ),
    size
  );
}
