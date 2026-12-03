"use client";
import { useEffect, useRef, useState } from "react";
import Window from "./Window";
import { useOS } from "./Desktop";

const N = 20; // grid is N x N
const CELL = 16;
const SPEED = 110; // ms per step
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const KEYS = {
  ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
  w: "up", s: "down", a: "left", d: "right", W: "up", S: "down", A: "left", D: "right",
};

const fresh = () => ({ snake: [[9, 10], [8, 10], [7, 10]], dir: "right", next: "right", food: [14, 10], score: 0 });

// Snake. Arrow keys / WASD (or the on-screen buttons). High score is kept in this browser.
export default function Snake() {
  const { wins, activeId } = useOS();
  const canvas = useRef(null);
  const game = useRef(fresh());
  const [status, setStatus] = useState("ready"); // ready | playing | paused | over
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const active = activeId === "snake" && wins.snake.open && !wins.snake.min;

  useEffect(() => {
    try { setBest(Number(localStorage.getItem("snake-best")) || 0); } catch {}
    draw();
  }, []);

  // pause when the window loses focus
  useEffect(() => {
    if (!active && status === "playing") setStatus("paused");
  }, [active, status]);

  function placeFood(g) {
    let f;
    do f = [Math.floor(Math.random() * N), Math.floor(Math.random() * N)];
    while (g.snake.some(([x, y]) => x === f[0] && y === f[1]));
    g.food = f;
  }

  function draw() {
    const c = canvas.current?.getContext("2d");
    if (!c) return;
    const g = game.current;
    c.fillStyle = "#0b1a0b";
    c.fillRect(0, 0, N * CELL, N * CELL);
    c.fillStyle = "#123312";
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if ((i + j) % 2) c.fillRect(i * CELL, j * CELL, CELL, CELL);
    c.fillStyle = "#ff4d6d";
    c.fillRect(g.food[0] * CELL + 3, g.food[1] * CELL + 3, CELL - 6, CELL - 6);
    g.snake.forEach(([x, y], i) => {
      c.fillStyle = i === 0 ? "#b6ff5c" : "#39ff14";
      c.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
    });
  }

  // game loop
  useEffect(() => {
    if (status !== "playing") return;
    const id = setInterval(() => {
      const g = game.current;
      g.dir = g.next;
      const [dx, dy] = DIRS[g.dir];
      const head = [g.snake[0][0] + dx, g.snake[0][1] + dy];
      const hit = head[0] < 0 || head[1] < 0 || head[0] >= N || head[1] >= N
        || g.snake.some(([x, y]) => x === head[0] && y === head[1]);
      if (hit) {
        setStatus("over");
        setBest((b) => {
          const nb = Math.max(b, g.score);
          try { localStorage.setItem("snake-best", String(nb)); } catch {}
          return nb;
        });
        return;
      }
      g.snake.unshift(head);
      if (head[0] === g.food[0] && head[1] === g.food[1]) {
        g.score += 10;
        setScore(g.score);
        placeFood(g);
      } else g.snake.pop();
      draw();
    }, SPEED);
    return () => clearInterval(id);
  }, [status]);

  function turn(d) {
    if (status !== "playing") start();
    const g = game.current;
    const opposite = { up: "down", down: "up", left: "right", right: "left" };
    if (d !== opposite[g.dir]) g.next = d;
  }
  function start() {
    if (status === "over" || status === "ready") {
      game.current = fresh();
      setScore(0);
      draw();
    }
    setStatus("playing");
  }

  // keyboard, only while the Snake window is the active one
  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.target.closest?.("input, textarea")) return;
      if (KEYS[e.key]) { e.preventDefault(); turn(KEYS[e.key]); }
      else if (e.key === " ") { e.preventDefault(); status === "playing" ? setStatus("paused") : start(); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  const message = { ready: "Press an arrow key or Start", paused: "Paused", over: "Game over", playing: "" }[status];

  return (
    <Window id="snake">
      <div className="snake">
        <div className="snake-bar">
          <span>Score: <b>{score}</b></span>
          <span>Best: <b>{best}</b></span>
          <button type="button" className="tool-btn" onClick={() => (status === "playing" ? setStatus("paused") : start())}>
            {status === "playing" ? "Pause" : status === "over" ? "Restart" : "Start"}
          </button>
        </div>
        <div className="snake-board">
          <canvas ref={canvas} width={N * CELL} height={N * CELL} aria-label="Snake game board" />
          {message && <div className="snake-msg">{message}</div>}
        </div>
        <div className="snake-pad" aria-label="Controls">
          <button type="button" className="tool-btn" onClick={() => turn("up")} aria-label="Up">▲</button>
          <button type="button" className="tool-btn" onClick={() => turn("left")} aria-label="Left">◀</button>
          <button type="button" className="tool-btn" onClick={() => turn("down")} aria-label="Down">▼</button>
          <button type="button" className="tool-btn" onClick={() => turn("right")} aria-label="Right">▶</button>
        </div>
      </div>
    </Window>
  );
}
