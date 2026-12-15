/* Pushp varsha: a small canvas confetti engine that throws marigold and rose petals,
   gold flakes and tulsi leaves instead of paper squares. No dependencies. */

export type PetalKind = "marigold" | "rose" | "gold" | "leaf" | "heart";

interface Particle {
  x: number; y: number; vx: number; vy: number;
  rot: number; vr: number; tilt: number; vt: number;
  size: number; kind: PetalKind; color: string;
  life: number; max: number; phase: number; sway: number; delay: number;
}

const COLORS: Record<PetalKind, string[]> = {
  marigold: ["#F59E0B", "#F97316", "#FBBF24", "#EA7A0C", "#FFB020"],
  rose: ["#B5123A", "#D6336C", "#9F1239", "#E05780", "#C81E4A"],
  gold: ["#E9C46A", "#D4A537", "#F5DEA0", "#C99632"],
  leaf: ["#4D7C0F", "#65A30D", "#3F6212"],
  heart: ["#7A1729", "#B5123A", "#E05780"],
};

interface Layer { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; parts: Particle[]; raf: number; host: HTMLElement; fixed: boolean }
const layers = new Map<HTMLElement, Layer>();

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

function layer(host: HTMLElement): Layer {
  let l = layers.get(host);
  if (l && l.canvas.isConnected) return l;
  const canvas = document.createElement("canvas");
  const fixed = host === document.body;
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: fixed ? "fixed" : "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: "9998" });
  host.appendChild(canvas);
  l = { canvas, ctx: canvas.getContext("2d")!, parts: [], raf: 0, host, fixed };
  layers.set(host, l);
  return l;
}

function size(l: Layer) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = l.fixed ? window.innerWidth : l.host.clientWidth;
  const h = l.fixed ? window.innerHeight : l.host.clientHeight;
  if (l.canvas.width !== Math.round(w * dpr) || l.canvas.height !== Math.round(h * dpr)) {
    l.canvas.width = Math.round(w * dpr);
    l.canvas.height = Math.round(h * dpr);
  }
  l.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w, h };
}

function draw(ctx: CanvasRenderingContext2D, p: Particle) {
  const s = p.size;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  switch (p.kind) {
    case "marigold": // a frilled petal
      ctx.ellipse(0, 0, s, s * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.18)";
      ctx.beginPath(); ctx.ellipse(-s * 0.25, -s * 0.12, s * 0.45, s * 0.2, 0, 0, Math.PI * 2);
      break;
    case "rose": // teardrop
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 1.1, -s * 0.6, s * 0.8, s * 0.9, 0, s);
      ctx.bezierCurveTo(-s * 0.8, s * 0.9, -s * 1.1, -s * 0.6, 0, -s);
      break;
    case "gold":
      ctx.rect(-s * 0.5, -s * 0.28, s, s * 0.56);
      break;
    case "leaf":
      ctx.moveTo(-s, 0);
      ctx.quadraticCurveTo(0, -s * 0.7, s, 0);
      ctx.quadraticCurveTo(0, s * 0.7, -s, 0);
      break;
    case "heart":
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.3, -s * 0.5, -s, 0, -s * 0.45);
      ctx.bezierCurveTo(s * 0.5, -s, s, -s * 0.3, 0, s * 0.35);
      break;
  }
  ctx.fill();
}

function loop(l: Layer) {
  const { w, h } = size(l);
  const ctx = l.ctx;
  ctx.clearRect(0, 0, w, h);
  l.parts = l.parts.filter((p) => p.life < p.max && p.y < h + 60);
  for (const p of l.parts) {
    if (p.delay > 0) { p.delay--; continue; }
    p.life++;
    const light = p.kind === "gold" || p.kind === "heart";
    p.vy += light ? 0.16 : 0.09;
    p.vx *= 0.985;
    p.vy *= p.vy > 0 ? (light ? 0.98 : 0.955) : 0.99;
    p.x += p.vx + Math.sin(p.life * 0.05 + p.phase) * p.sway;
    p.y += p.vy;
    p.rot += p.vr;
    p.tilt += p.vt;
    const fade = Math.min(1, (p.max - p.life) / 40);
    ctx.save();
    ctx.globalAlpha = Math.max(0, fade);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, Math.cos(p.tilt));
    draw(ctx, p);
    ctx.restore();
  }
  if (l.parts.length) l.raf = requestAnimationFrame(() => loop(l));
  else { ctx.clearRect(0, 0, w, h); l.raf = 0; }
}

function start(l: Layer) { if (!l.raf) l.raf = requestAnimationFrame(() => loop(l)); }

function make(kind: PetalKind, x: number, y: number, vx: number, vy: number, delay = 0): Particle {
  const big = kind === "marigold" || kind === "rose";
  return {
    x, y, vx, vy, kind, color: pick(COLORS[kind]),
    rot: rand(0, Math.PI * 2), vr: rand(-0.12, 0.12), tilt: rand(0, Math.PI), vt: rand(0.04, 0.12),
    size: big ? rand(5, 9) : kind === "heart" ? rand(6, 9) : rand(3, 6),
    life: 0, max: rand(150, 230), phase: rand(0, 6), sway: big ? rand(0.4, 1.1) : rand(0.1, 0.5), delay,
  };
}

/** Burst from a point (client coordinates), e.g. an add-to-bag button. */
export function burst(x: number, y: number, opts: { host?: HTMLElement | null; count?: number; kinds?: PetalKind[]; power?: number; spread?: number } = {}) {
  if (typeof window === "undefined" || reduced()) return;
  const host = opts.host ?? document.body;
  const l = layer(host);
  const r = l.fixed ? { left: 0, top: 0 } : host.getBoundingClientRect();
  const kinds = opts.kinds ?? ["marigold", "marigold", "rose", "gold", "leaf"];
  const n = opts.count ?? 26;
  const power = opts.power ?? 9;
  const spread = opts.spread ?? 1.1;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + rand(-spread, spread);
    const v = rand(power * 0.45, power);
    l.parts.push(make(pick(kinds), x - r.left, y - r.top, Math.cos(a) * v, Math.sin(a) * v));
  }
  start(l);
}

/** Burst from the centre of an element. */
export function burstFrom(el: Element | null | undefined, opts: Parameters<typeof burst>[2] = {}) {
  if (!el) return;
  const b = el.getBoundingClientRect();
  burst(b.left + b.width / 2, b.top + b.height / 2, opts);
}

/** A shower of petals falling across the whole host, for big moments like an order placed. */
export function shower(opts: { host?: HTMLElement | null; count?: number; kinds?: PetalKind[] } = {}) {
  if (typeof window === "undefined" || reduced()) return;
  const host = opts.host ?? document.body;
  const l = layer(host);
  const { w } = size(l);
  const kinds = opts.kinds ?? ["marigold", "marigold", "marigold", "rose", "rose", "gold", "gold", "leaf"];
  const n = opts.count ?? 150;
  for (let i = 0; i < n; i++) {
    l.parts.push(make(pick(kinds), rand(-20, w + 20), rand(-60, -10), rand(-0.8, 0.8), rand(0.6, 2.4), Math.floor(rand(0, 90))));
    l.parts[l.parts.length - 1].max = rand(260, 380);
  }
  start(l);
}

/** Two side cannons, like the doors of a mandir opening. */
export function cannons(opts: { host?: HTMLElement | null; count?: number } = {}) {
  if (typeof window === "undefined" || reduced()) return;
  const host = opts.host ?? document.body;
  const l = layer(host);
  const { w, h } = size(l);
  const n = opts.count ?? 60;
  for (let i = 0; i < n; i++) {
    const left = i % 2 === 0;
    const a = left ? rand(-1.25, -0.75) : Math.PI + rand(0.75, 1.25);
    const v = rand(9, 15);
    l.parts.push(make(pick<PetalKind>(["marigold", "marigold", "rose", "gold", "gold", "leaf"]), left ? -10 : w + 10, h * 0.72, Math.cos(a) * v, Math.sin(a) * v, Math.floor(rand(0, 12))));
  }
  start(l);
}
