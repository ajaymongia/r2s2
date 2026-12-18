"use client";
import { useCallback, useEffect, useRef } from "react";

/* Small physics kit for the app, after Apple's "Designing Fluid Interfaces".
   Springs are set by damping ratio (1 = no overshoot) and response (seconds), start from the value
   on screen and take the finger's velocity, so a gesture never has a seam or a jump. */

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export type SpringOpts = { damping?: number; response?: number; velocity?: number };

/** Animate a number from `from` to `to`. Returns a stop function, so any new input can interrupt it. */
export function spring(from: number, to: number, onFrame: (v: number) => void, opts: SpringOpts = {}, onDone?: () => void) {
  const { damping = 1, response = 0.35 } = opts;
  if (reducedMotion()) { onFrame(to); onDone?.(); return () => {}; }
  const k = Math.pow((2 * Math.PI) / response, 2); // stiffness, mass 1
  const c = (4 * Math.PI * damping) / response; // damping coefficient
  let x = from, v = opts.velocity ?? 0, last = performance.now(), raf = 0, live = true;
  const step = (now: number) => {
    if (!live) return;
    let dt = Math.min(0.064, (now - last) / 1000);
    last = now;
    while (dt > 0) { // fixed small steps keep the spring stable on slow frames
      const h = Math.min(dt, 1 / 240);
      v += (-k * (x - to) - c * v) * h;
      x += v * h;
      dt -= h;
    }
    if (Math.abs(x - to) < 0.3 && Math.abs(v) < 8) { onFrame(to); live = false; onDone?.(); return; }
    onFrame(x);
    raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
  return () => { live = false; cancelAnimationFrame(raf); };
}

/** Where a flick would come to rest, the same decay curve as iOS scrolling. */
export const project = (velocity: number, rate = 0.998) => ((velocity / 1000) * rate) / (1 - rate);

/** Past a boundary the element follows less and less, instead of stopping dead. */
export const rubberband = (over: number, dim: number, c = 0.55) => (over * dim * c) / (dim + c * Math.abs(over));

/** Velocity in px/s from the last ~100ms of pointer history. */
function velocityOf(hist: { y: number; t: number }[], at: number) {
  const now = hist[hist.length - 1];
  if (!now || at - now.t > 80) return 0; // the finger stopped before letting go: no throw
  const old = hist.find((h) => now.t - h.t < 100) ?? hist[0];
  const dt = (now.t - old.t) / 1000;
  return dt > 0 ? (now.y - old.y) / dt : 0;
}

export const haptic = (ms = 8) => { try { navigator.vibrate?.(ms); } catch { /* not supported */ } };

/**
 * Drag a bottom sheet down to close it. The panel tracks the finger 1:1 from where it was grabbed,
 * resists when pulled up, and on release either springs home or is thrown off screen with the
 * finger's velocity, chosen from where the flick would land, not where the finger let go.
 */
export function useDragSheet(opts: {
  panel: React.RefObject<HTMLElement | null>;
  scrim?: React.RefObject<HTMLElement | null>;
  onDismiss: () => void;
  enabled?: boolean;
}) {
  const o = useRef(opts);
  o.current = opts;
  const st = useRef({ y0: 0, dy: 0, id: -1, moved: false, hist: [] as { y: number; t: number }[], stop: () => {} });

  const paint = useCallback((dy: number) => {
    const p = o.current.panel.current;
    if (!p) return;
    st.current.dy = dy;
    p.style.transition = "none";
    p.style.transform = `translate3d(0, ${dy}px, 0)`;
    const s = o.current.scrim?.current;
    if (s) { s.style.transition = "none"; s.style.opacity = String(Math.max(0, 1 - Math.max(0, dy) / (p.offsetHeight || 1))); }
  }, []);

  const release = useCallback(() => {
    const p = o.current.panel.current, s = o.current.scrim?.current;
    if (p) { p.style.transition = ""; p.style.transform = ""; }
    if (s) { s.style.transition = ""; s.style.opacity = ""; }
    st.current.dy = 0;
  }, []);

  /** Spring the sheet away, then tell the owner. Used by the close button too, so every exit is the same path. */
  const dismiss = useCallback((velocity = 0) => {
    const p = o.current.panel.current;
    if (!p) { o.current.onDismiss(); return; }
    st.current.stop();
    const h = p.offsetHeight;
    st.current.stop = spring(st.current.dy, h, paint, { damping: 1, response: 0.3, velocity }, () => {
      o.current.onDismiss();
      requestAnimationFrame(() => requestAnimationFrame(release));
    });
  }, [paint, release]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (o.current.enabled === false || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button, a, input")) return;
    st.current.stop(); // grabbing a moving sheet catches it where it is
    const t = st.current;
    t.y0 = e.clientY - t.dy; t.id = e.pointerId; t.moved = t.dy !== 0;
    t.hist = [{ y: e.clientY, t: e.timeStamp }];
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    const t = st.current;
    if (t.id !== e.pointerId) return;
    const raw = e.clientY - t.y0;
    if (!t.moved && Math.abs(raw) < 6) return; // small slop so a tap stays a tap
    t.moved = true;
    t.hist.push({ y: e.clientY, t: e.timeStamp });
    if (t.hist.length > 8) t.hist.shift();
    const h = o.current.panel.current?.offsetHeight ?? 600;
    paint(raw < 0 ? rubberband(raw, h) : raw);
  }, [paint]);

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    const t = st.current;
    if (t.id !== e.pointerId) return;
    t.id = -1;
    if (!t.moved) return;
    const v = velocityOf(t.hist, e.timeStamp);
    const h = o.current.panel.current?.offsetHeight ?? 600;
    if (t.dy + project(v) > h * 0.45 && v > -200) { haptic(); dismiss(Math.max(v, 0)); return; }
    t.stop = spring(t.dy, 0, paint, { damping: Math.abs(v) > 300 ? 0.8 : 1, response: 0.3, velocity: v }, release);
  }, [dismiss, paint, release]);

  useEffect(() => () => st.current.stop(), []);

  return { dismiss, handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp } };
}
