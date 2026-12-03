"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { EMAIL, SITE_URL } from "../lib/site";

// The "Contacting Sammy" box. Send Message goes to the real contact form;
// the rest are just for fun.
export default function ContactBox({ name = "Sammy" }) {
  const [toast, setToast] = useState("");
  const [fav, setFav] = useState(false);

  useEffect(() => {
    try { setFav(localStorage.getItem("fav") === "1"); } catch {}
  }, []);

  const say = (msg) => {
    setToast(msg);
    clearTimeout(say.t);
    say.t = setTimeout(() => setToast(""), 2500);
  };

  function favorite() {
    const next = !fav;
    setFav(next);
    try { localStorage.setItem("fav", next ? "1" : "0"); } catch {}
    say(next ? "Added to your favorites ★" : "Removed from favorites");
  }

  async function forward() {
    try {
      await navigator.clipboard.writeText(SITE_URL);
      say("Link copied");
    } catch {
      say(`Share this: ${SITE_URL}`);
    }
  }

  return (
    <div className="box">
      <div className="box-title">Contacting {name}</div>
      <div className="box-body contact-grid">
        <Link href="/contact">✉️ Send Message</Link>
        <button type="button" className="linkish" onClick={forward}>🔗 Copy Link</button>
        <a href={`mailto:${EMAIL}`}>📧 E-mail</a>
        <Link href="/blog">📝 Read Blog</Link>
        <Link href="/videos">📺 View Videos</Link>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
