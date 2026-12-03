"use client";
import Window from "./Window";
import { PROJECTS, STATUS_LABEL } from "../../app/projects/data";
import { DISPLAY_NAME, EMAIL, INTERESTS, LOCATION, SITE_URL, SKILLS, SOCIALS } from "../../lib/site";

const rule = "-".repeat(44);

// Plain-text resume, built from the same info the rest of the site uses
// (SKILLS / INTERESTS in lib/site.js and PROJECTS in app/projects/data.js).
const TEXT = [
  DISPLAY_NAME.toUpperCase(),
  `Computer engineering · ${LOCATION}`,
  `${EMAIL} · ${SITE_URL.replace("https://", "")}`,
  ...SOCIALS.map(([label, , text]) => `${label}: ${text}`),
  "",
  "FOCUS",
  rule,
  "Cloud systems, AI, and hardware up through web apps.",
  "",
  "SKILLS",
  rule,
  ...SKILLS.map(([k, v]) => `${(k + ":").padEnd(14)}${v}`),
  "",
  "PROJECTS",
  rule,
  ...PROJECTS.flatMap((p) => [
    `${p.name}  (${STATUS_LABEL[p.status]}${p.started ? `, ${p.started}` : ""})`,
    `  ${p.desc}`,
    ...(p.builtWith ? [`  Built with: ${p.builtWith}`] : []),
    ...(p.link ? [`  ${p.link}`] : []),
    "",
  ]),
  "INTERESTS",
  rule,
  ...INTERESTS.map(([k, v]) => `${(k + ":").padEnd(14)}${v}`),
].join("\n");

export default function Resume() {
  function download() {
    const url = URL.createObjectURL(new Blob([TEXT], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "sammy-resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <Window id="resume">
      <div className="app-bar">
        <button type="button" className="tool-btn" onClick={download}>Download .txt</button>
      </div>
      <pre className="resume">{TEXT}</pre>
    </Window>
  );
}
