// Server-side storage for the visitor count, the comment wall and the rate limits.
//
// Online (Vercel): uses Upstash Redis through its REST API. Add the Upstash Redis
// integration in Vercel (Storage tab) and it sets KV_REST_API_URL / KV_REST_API_TOKEN
// (or UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN) for you.
//
// On your computer (no env vars): saves to .data/store.json instead.
//
// IP addresses are never stored. Each one is turned into a one-way hash first,
// which is enough to recognize a repeat visitor but can't be turned back.
import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const SALT = process.env.IP_SALT || "samy.lol-change-me";

export function clientIp(request) {
  // Vercel sets these itself, so visitors can't fake them to get around the limits.
  const h = request.headers;
  const first = (v) => v && v.split(",")[0].trim();
  return (
    first(h.get("x-vercel-forwarded-for")) ||
    h.get("x-real-ip") ||
    first(h.get("x-forwarded-for")) ||
    "local"
  );
}

export function hashIp(ip) {
  return crypto.createHash("sha256").update(SALT + "|" + ip).digest("hex").slice(0, 32);
}

// ---------- Redis (online) ----------
async function redis(...command) {
  const res = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis error ${res.status}`);
  return (await res.json()).result;
}

// ---------- JSON file (fallback when no database is connected) ----------
// Only `npm run dev` writes into the project folder. Everywhere else (Vercel included)
// uses the temp folder, the only place a server there may write. It gets wiped now and
// then, so online this is a stopgap: connect Upstash Redis for counts and limits that last.
const FILE =
  process.env.NODE_ENV === "development"
    ? path.join(process.cwd(), ".data", "store.json")
    : path.join(os.tmpdir(), "samy-store.json");
let queue = Promise.resolve();
function withFile(fn) {
  // run one read-modify-write at a time so parallel requests don't clobber each other
  const run = queue.then(async () => {
    let data = {};
    try { data = JSON.parse(await fs.readFile(FILE, "utf8")); } catch {}
    data.visitors ??= [];
    data.contact ??= {};
    data.comments ??= [];
    data.commentLimit ??= {};
    const result = await fn(data);
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(data, null, 2));
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

// ---------- public API ----------
/** Records this visitor (once per IP) and returns the number of unique visitors. */
export async function recordVisit(ipHash) {
  if (URL_) {
    await redis("SADD", "visitors", ipHash);
    return Number(await redis("SCARD", "visitors"));
  }
  return withFile((d) => {
    if (!d.visitors.includes(ipHash)) d.visitors.push(ipHash);
    return d.visitors.length;
  });
}

/**
 * Claims this visitor's contact-form slot. Returns true if they may send now,
 * false if they already sent a message within the last `seconds`.
 */
export async function claimContactSlot(ipHash, seconds) {
  if (URL_) {
    // SET ... NX EX only succeeds if no message was sent from this IP in the window
    return (await redis("SET", `contact:${ipHash}`, "1", "NX", "EX", seconds)) === "OK";
  }
  return withFile((d) => {
    const now = Date.now();
    if (d.contact[ipHash] && now - d.contact[ipHash] < seconds * 1000) return false;
    d.contact[ipHash] = now;
    return true;
  });
}

/** Frees the slot again, e.g. when the e-mail failed to send so they can retry. */
export async function releaseContactSlot(ipHash) {
  if (URL_) return redis("DEL", `contact:${ipHash}`);
  return withFile((d) => { delete d.contact[ipHash]; });
}

// ---------- comment wall ----------
const MAX_COMMENTS = 200; // only the newest 200 are kept

/** Newest comments first: [{ name, text, date }] */
export async function getComments(limit = 50) {
  if (URL_) {
    const raw = (await redis("LRANGE", "comments", 0, limit - 1)) || [];
    return raw.map((r) => { try { return JSON.parse(r); } catch { return null; } }).filter(Boolean);
  }
  return withFile((d) => d.comments.slice(0, limit));
}

export async function addComment(comment) {
  if (URL_) {
    await redis("LPUSH", "comments", JSON.stringify(comment));
    await redis("LTRIM", "comments", 0, MAX_COMMENTS - 1);
    return;
  }
  return withFile((d) => {
    d.comments.unshift(comment);
    d.comments = d.comments.slice(0, MAX_COMMENTS);
  });
}

/** One comment per visitor every `seconds`. Returns false if they posted too recently. */
export async function claimCommentSlot(ipHash, seconds) {
  if (URL_) {
    return (await redis("SET", `comment:${ipHash}`, "1", "NX", "EX", seconds)) === "OK";
  }
  return withFile((d) => {
    const now = Date.now();
    if (d.commentLimit[ipHash] && now - d.commentLimit[ipHash] < seconds * 1000) return false;
    d.commentLimit[ipHash] = now;
    return true;
  });
}
