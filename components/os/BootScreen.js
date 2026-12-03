"use client";
import { useEffect, useState } from "react";

// Fake startup screen shown on someone's first visit: a terminal boot log that ends
// with a login. Click or press a key to skip. A tiny script in app/layout.js hides it
// before paint on later visits.
function finished() {
  document.documentElement.dataset.booted = "1";
  try { localStorage.setItem("booted", "1"); } catch {}
}

// [delay before the line in ms, text, kind]
const LOG = [
  [0, "samyOS BIOS v2.6", "dim"],
  [120, "Memory test ......... 16384 MB OK", "dim"],
  [120, "Detecting drives .... 1 found", "dim"],
  [180, "Booting samyOS...", ""],
  [160, "Mounted /home/sammy", "ok"],
  [110, "Started network", "ok"],
  [110, "Loaded window manager", "ok"],
  [110, "Loaded apps: browser terminal music notes resume github paint snake", "ok"],
  [110, "Started desktop", "ok"],
];
const USER = "guest";
const TYPE_MS = 70; // per letter of the login
const HOLD_MS = 550; // after "Welcome", before the desktop shows

export default function BootScreen() {
  const [done, setDone] = useState(false);
  const [shown, setShown] = useState(0); // log lines visible
  const [typed, setTyped] = useState(-1); // letters of the login typed (-1 = no prompt yet)
  const [welcome, setWelcome] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.booted) return setDone(true);
    const finish = () => { setDone(true); finished(); };
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));

    let t = 0;
    LOG.forEach(([wait], i) => { t += wait; at(t, () => setShown(i + 1)); });
    t += 250;
    at(t, () => setTyped(0));
    for (let i = 1; i <= USER.length; i++) { t += TYPE_MS; at(t, () => setTyped(i)); }
    t += 200;
    at(t, () => setWelcome(true));
    at(t + HOLD_MS, finish);

    addEventListener("keydown", finish, { once: true });
    return () => { timers.forEach(clearTimeout); removeEventListener("keydown", finish); };
  }, []);

  if (done) return null;
  return (
    <div className="boot" role="status" aria-label="Starting samyOS" onClick={() => { setDone(true); finished(); }}>
      <pre className="boot-log">
        {LOG.slice(0, shown).map(([, text, kind], i) => (
          <div key={i} className={kind === "dim" ? "boot-dim" : ""}>
            {kind === "ok" && <><span className="boot-ok">[  OK  ]</span>{" "}</>}
            {text}
          </div>
        ))}
        {typed >= 0 && (
          <div className="boot-login">
            {"\n"}samy.lol login: {USER.slice(0, typed)}
            {!welcome && <span className="boot-cursor">█</span>}
          </div>
        )}
        {welcome && <div>{"\n"}Welcome, {USER}. Starting desktop...</div>}
      </pre>
      <div className="boot-skip">click or press any key to skip</div>
    </div>
  );
}
