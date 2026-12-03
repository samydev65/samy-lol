"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Window from "./Window";
import { APPS, useOS } from "./Desktop";
import { WALLPAPERS, setWallpaper } from "./Wallpaper";
import { EMAIL, LOCATION, SOCIALS } from "../../lib/site";

const BOOT = [
  "samyOS [Version 2.0.26]",
  "(c) samy.lol. All rights reserved.",
  "",
  'Type "help" to see what I can do.',
];

const HELP = [
  "help              this list",
  "whoami            who runs this place",
  "ls                list every page",
  "open <name>       open a page or app (try: open blog, open music)",
  "projects | blog | videos | about | contact",
  "socials           where else to find me",
  "theme <xp|98|night>",
  "wallpaper <name>  clouds, sunset, vapor, stars, teal, theme",
  "apps              list the apps you can open",
  "neofetch          system info",
  "date | echo <text> | clear | exit",
];

const LOGO = [
  " .---------. ",
  " | >_      | ",
  " |         | ",
  " '---------' ",
  "     _||_    ",
  "    [____]   ",
];

// A fake command prompt. `pages` is the site's search index ({ href, title }).
export default function Terminal({ pages = [] }) {
  const router = useRouter();
  const { wins, act } = useOS();
  const [lines, setLines] = useState(BOOT);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const started = useRef(Date.now());
  const inputRef = useRef(null);
  const screen = useRef(null);

  useEffect(() => {
    if (wins.terminal.open && !wins.terminal.min) inputRef.current?.focus();
  }, [wins.terminal.open, wins.terminal.min]);

  useEffect(() => {
    if (screen.current) screen.current.scrollTop = screen.current.scrollHeight;
  }, [lines]);

  const goPage = (href) => { act.open("browser"); router.push(href); };

  function findPage(name) {
    const q = name.toLowerCase().replace(/^\//, "");
    return pages.find((p) => p.href === "/" + q || p.title.toLowerCase() === q)
      || pages.find((p) => p.title.toLowerCase().includes(q) || p.href.includes(q));
  }

  function run(raw) {
    const cmd = raw.trim();
    const [name, ...args] = cmd.split(/\s+/);
    const arg = args.join(" ");
    const out = [];
    switch ((name || "").toLowerCase()) {
      case "": break;
      case "help": out.push(...HELP); break;
      case "whoami":
        out.push("sammy. into computer engineering: cloud, AI, hardware, the web.", `based in ${LOCATION.toLowerCase()}.`);
        break;
      case "ls": case "dir":
        out.push(...pages.map((p) => `${p.href.padEnd(28)} ${p.title}`));
        break;
      case "cd": case "open": case "start": {
        if (!arg) { out.push("open what? try: open blog"); break; }
        const appId = Object.keys(APPS).find((id) => id === arg.toLowerCase() || APPS[id].short.toLowerCase() === arg.toLowerCase());
        if (appId) { act.open(appId); out.push(`opening ${APPS[appId].short}...`); break; }
        const page = findPage(arg);
        if (page) { goPage(page.href); out.push(`opening ${page.title}...`); }
        else out.push(`'${arg}' not found. type "ls" to see pages.`);
        break;
      }
      case "projects": case "blog": case "videos": case "about": case "contact":
        goPage("/" + name.toLowerCase()); out.push(`opening ${name.toLowerCase()}...`); break;
      case "home": goPage("/"); out.push("opening home..."); break;
      case "socials":
        out.push(...SOCIALS.map(([label, href]) => `${label.padEnd(10)} ${href}`), `${"E-mail".padEnd(10)} ${EMAIL}`);
        break;
      case "theme": {
        const t = arg.toLowerCase();
        if (!["xp", "98", "night"].includes(t)) { out.push("usage: theme xp | theme 98 | theme night"); break; }
        document.documentElement.dataset.theme = t;
        try { localStorage.setItem("theme", t); } catch {}
        out.push(`theme set to ${t}.`);
        break;
      }
      case "neofetch": {
        const up = Math.floor((Date.now() - started.current) / 1000);
        const info = [
          "sammy@samy.lol",
          "--------------",
          "OS: samyOS 2.0",
          "Host: samy.lol",
          "Kernel: Next.js",
          "Shell: samsh",
          `Theme: ${document.documentElement.dataset.theme}`,
          `Uptime: ${Math.floor(up / 60)}m ${up % 60}s`,
        ];
        info.forEach((l, i) => out.push((LOGO[i] ?? " ".repeat(13)) + "  " + l));
        break;
      }
      case "wallpaper": {
        const w = WALLPAPERS.find(([id]) => id === arg.toLowerCase());
        if (!w) { out.push(`usage: wallpaper ${WALLPAPERS.map(([id]) => id).join(" | ")}`); break; }
        setWallpaper(w[0]);
        out.push(`wallpaper set to ${w[1].toLowerCase()}.`);
        break;
      }
      case "apps":
        out.push(...Object.entries(APPS).map(([id, a]) => `${id.padEnd(10)} ${a.title}`), 'open one with: open <name>');
        break;
      case "date": out.push(new Date().toString()); break;
      case "echo": out.push(arg); break;
      case "clear": case "cls": setLines([]); return;
      case "exit": act.close("terminal"); setLines(BOOT); return;
      case "sudo": out.push("permission denied."); break;
      case "rm": out.push("permission denied."); break;
      case "hello": case "hi": case "hey": out.push('type "help" to see commands.'); break;
      default: out.push(`'${name}' is not recognized as a command. type "help".`);
    }
    setLines((l) => [...l, `C:\\samy> ${cmd}`, ...out]);
  }

  function onKey(e) {
    if (e.key === "Enter") {
      run(input);
      if (input.trim()) setHistory((h) => [input, ...h].slice(0, 30));
      setInput("");
      setHIndex(-1);
    } else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = Math.min(hIndex + 1, history.length - 1);
      setHIndex(i); setInput(history[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = hIndex - 1;
      setHIndex(Math.max(i, -1)); setInput(i < 0 ? "" : history[i]);
    }
  }

  return (
    <Window id="terminal">
      <div className="term" ref={screen} onClick={() => inputRef.current?.focus()}>
        {lines.map((l, i) => <div key={i} className="term-line">{l || "\u00a0"}</div>)}
        <label className="term-input">
          <span>C:\samy&gt;</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command"
          />
        </label>
      </div>
    </Window>
  );
}
