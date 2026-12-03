"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Window from "./os/Window";
import { useOS } from "./os/Desktop";
import { PLAYLIST, PLAYLIST_URL } from "../lib/playlist";

const fmt = (s) => (Number.isFinite(s) && s > 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");
const BARS = 28;
const API_SRC = "https://www.youtube.com/iframe_api";

// Loads YouTube's player API once and hands it to `cb`.
function withYouTube(cb, onError) {
  if (window.YT?.Player) return cb(window.YT);
  (window.__ytWaiting ||= []).push(cb);
  if (document.querySelector(`script[src="${API_SRC}"]`)) return;
  const prev = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => {
    prev?.();
    window.__ytWaiting.splice(0).forEach((f) => f(window.YT));
  };
  const s = document.createElement("script");
  s.src = API_SRC;
  s.async = true;
  s.onerror = onError;
  document.body.appendChild(s);
}

// Music app: a CD with my face on it that spins while my playlist plays, plus a
// visualizer, a seek bar and the track list. The songs stream from YouTube through a
// hidden player (lib/playlist.js), so only this player shows. Nothing from YouTube
// loads until someone presses play.
export default function SongPlayer() {
  const { wins } = useOS();
  const tracks = PLAYLIST;
  const host = useRef(null);
  const player = useRef(null);
  const canvas = useRef(null);
  const [state, setState] = useState("idle"); // idle | loading | ready | error
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [error, setError] = useState(false);
  const track = tracks[index];
  const indexRef = useRef(0);
  indexRef.current = index;

  const go = useCallback((step) => {
    setIndex((i) => (i + step + tracks.length) % tracks.length);
  }, [tracks.length]);

  // first play: load the API and build the hidden player
  function boot(startAt) {
    setState("loading");
    withYouTube((YT) => {
      const el = document.createElement("div");
      host.current.appendChild(el);
      player.current = new YT.Player(el, {
        width: 200,
        height: 200,
        videoId: tracks[startAt].id,
        playerVars: { autoplay: 1, controls: 0, disablekb: 1, playsinline: 1, rel: 0 },
        events: {
          onReady: (e) => {
            setState("ready");
            e.target.setVolume(volume * 100);
            e.target.playVideo();
          },
          onStateChange: (e) => {
            const S = YT.PlayerState;
            if (e.data === S.PLAYING) { setPlaying(true); setError(false); setDuration(e.target.getDuration()); }
            else if (e.data === S.PAUSED) setPlaying(false);
            else if (e.data === S.ENDED) go(1);
          },
          // a video that won't play (removed, blocked in a country) skips to the next one
          onError: () => { setError(true); setTimeout(() => go(1), 1200); },
        },
      });
    }, () => setState("error"));
  }

  function toggle() {
    if (state === "idle" || state === "error") return boot(index);
    const p = player.current;
    if (!p?.getPlayerState) return;
    playing ? p.pauseVideo() : p.playVideo();
  }

  function pick(i) {
    if (i === index) return toggle();
    setIndex(i);
  }

  // switching songs: load it into the player (keeps playing) or start the player
  // (compares with the last song rather than skipping the first run, which React's
  // dev mode runs twice; otherwise the music would start on page load)
  const shown = useRef(0);
  useEffect(() => {
    if (shown.current === index) return;
    shown.current = index;
    setTime(0);
    setDuration(0);
    if (state === "idle") return boot(index);
    player.current?.loadVideoById?.(tracks[index].id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    player.current?.setVolume?.(volume * 100);
  }, [volume]);

  // follow the song's position while it plays
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const p = player.current;
      if (!p?.getCurrentTime) return;
      setTime(p.getCurrentTime());
      setDuration(p.getDuration());
    }, 500);
    return () => clearInterval(id);
  }, [playing]);

  // closing the Music window stops the music
  useEffect(() => {
    if (!wins.music.open) player.current?.pauseVideo?.();
  }, [wins.music.open]);

  // visualizer bars. YouTube doesn't share its audio with the page, so the bars are
  // animated to the beat feel instead of measured.
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const g = c.getContext("2d");
    const level = new Array(BARS).fill(0);
    let raf;
    const draw = (t = 0) => {
      const { width: w, height: h } = c;
      g.clearRect(0, 0, w, h);
      const beat = Math.pow(Math.max(0, Math.sin((t / 1000) * Math.PI * 2 * (124 / 60) / 2)), 6); // ~124 bpm kick
      const bw = w / BARS;
      for (let i = 0; i < BARS; i++) {
        const lowEnd = 1 - i / BARS;
        const target = playing
          ? 0.12 + 0.55 * lowEnd * beat + 0.3 * Math.random() * (0.4 + 0.6 * Math.abs(Math.sin(t / 700 + i * 0.6)))
          : 0;
        level[i] += (target - level[i]) * (target > level[i] ? 0.45 : 0.12);
        const v = Math.min(1, level[i]);
        const bh = Math.max(2, v * h);
        g.fillStyle = `hsl(${200 + (i / BARS) * 120} 85% ${45 + v * 20}%)`;
        g.fillRect(i * bw + 1, h - bh, bw - 2, bh);
      }
      if (playing || level.some((l) => l > 0.01)) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const status = state === "loading"
    ? "Loading…"
    : state === "error"
      ? "Couldn't reach YouTube"
      : error
        ? "Can't play this one, skipping"
        : playing
          ? "Now playing"
          : time > 0
            ? "Paused"
            : "Click the disc to play";

  return (
    <Window id="music">
      <div className="music">
        <div className="disc-row">
          <button
            type="button"
            className={`disc ${playing ? "spinning" : ""}`}
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.png" alt="" className="disc-label" />
            <span className="disc-hole" />
          </button>
          <div className="music-info">
            <span className="muted">{status}</span>
            <b className="track-title">{track.title}</b>
            <span className="track-artist">{track.artist}</span>
            <div className="music-ctrls">
              <button type="button" className="tool-btn" onClick={() => go(-1)} aria-label="Previous song">⏮</button>
              <button type="button" className="tool-btn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>{playing ? "⏸" : "▶"}</button>
              <button type="button" className="tool-btn" onClick={() => go(1)} aria-label="Next song">⏭</button>
              <input
                type="range" className="vol" min="0" max="1" step="0.05" value={volume}
                onChange={(e) => setVolume(+e.target.value)} aria-label="Volume"
              />
            </div>
          </div>
        </div>

        <canvas ref={canvas} className="viz" width={320} height={56} aria-hidden="true" />

        <div className="seek">
          <span>{fmt(time)}</span>
          <input
            type="range" min="0" max={duration || 0} step="0.5" value={Math.min(time, duration || 0)}
            onChange={(e) => { setTime(+e.target.value); player.current?.seekTo?.(+e.target.value, true); }}
            disabled={!duration} aria-label="Seek"
          />
          <span>{fmt(duration)}</span>
        </div>

        <ol className="tracklist">
          {tracks.map((t, i) => (
            <li key={t.id}>
              <button type="button" className={i === index ? "on" : ""} onClick={() => pick(i)}>
                <span className="tl-n">{i === index && playing ? "♪" : i + 1}</span>
                <span className="tl-t">{t.title}</span>
                <span className="muted tl-a">{t.artist}</span>
              </button>
            </li>
          ))}
        </ol>

        <a className="music-link" href={PLAYLIST_URL} target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>

        {/* the YouTube player lives here, out of sight */}
        <div className="yt-host" ref={host} aria-hidden="true" />
      </div>
    </Window>
  );
}
