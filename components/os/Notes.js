"use client";
import Window from "./Window";
import { LAST_EDITED, NOW } from "../../lib/site";

const TEXT = [
  "now.txt",
  "=======",
  "",
  "what i'm up to right now:",
  "",
  ...NOW.map(([k, v]) => `* ${k}: ${v}`),
  "",
  `(last updated ${LAST_EDITED})`,
].join("\n");

// A notepad window showing what I'm up to (the "Now" list from lib/site.js).
export default function Notes() {
  return (
    <Window id="notes">
      <div className="menubar" aria-hidden="true"><span>File</span><span>Edit</span><span>Format</span><span>Help</span></div>
      <textarea className="notepad" readOnly value={TEXT} aria-label="now.txt" />
    </Window>
  );
}
