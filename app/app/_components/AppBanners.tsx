"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { haptic } from "./motion";

const BANNERS = [
  { src: "/img/banners/laddu-gopal-divine-poshak-m.webp", alt: "Divine Poshak for Laddu Gopal: festive gota-patti and soft mulmul", href: "/app/shop?c=laddu-gopal" },
  { src: "/img/banners/mata-rani-royal-poshak-m.webp", alt: "Royal Poshak for Mata Rani: royal makhmal and warm woollen", href: "/app/shop?c=devi" },
];
const HOLD = 5200;
const DUR = 1100; // matches the .hm-bn animations in app-v2.css

/** The app's banner, the same reveal as the website: banners are stacked, the next one wipes in from the side it
 *  comes from while its photo settles, the one leaving drifts back and dims. A drag pulls the photo with the finger;
 *  a flick or a long enough pull moves on in that direction. */
export function AppBanners() {
  const n = BANNERS.length;
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const [cycle, setCycle] = useState(0);
  const view = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; dx: number; on: boolean; hist: { x: number; t: number }[] } | null>(null);
  const lock = useRef(0);
  const moved = useRef(false); // a drag just ended: swallow the click it produces

  const go = useCallback((to: number, d?: 1 | -1) => {
    const next = ((to % n) + n) % n;
    if (next === i || performance.now() < lock.current) return;
    lock.current = performance.now() + DUR * 0.55;
    setDir(d ?? (to > i ? 1 : -1));
    setPrev(i); setI(next); setCycle((c) => c + 1);
  }, [i, n]);

  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), DUR + 50);
    return () => clearTimeout(t);
  }, [prev, cycle]);

  useEffect(() => {
    if (n < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(i + 1, 1), HOLD);
    return () => clearTimeout(t);
  }, [i, go, n, cycle]);

  const setDrag = (dx: number) => view.current?.style.setProperty("--drag", `${dx}px`);
  const end = (e: React.PointerEvent) => {
    const d = drag.current; drag.current = null;
    if (!d) return;
    if (view.current?.classList.contains("dragging")) { moved.current = true; setTimeout(() => { moved.current = false; }, 60); }
    view.current?.classList.remove("dragging"); setDrag(0);
    if (!d.on) return;
    const last = d.hist[d.hist.length - 1], old = d.hist.find((h) => last.t - h.t < 100) ?? d.hist[0];
    const v = e.timeStamp - last.t > 80 || last.t === old.t ? 0 : ((last.x - old.x) / (last.t - old.t)) * 1000;
    const projected = d.dx + (v / 1000) * 0.998 / (1 - 0.998);
    const w = view.current?.offsetWidth ?? 360;
    if (projected < -w * 0.3) { haptic(); go(i + 1, 1); } else if (projected > w * 0.3) { haptic(); go(i - 1, -1); }
  };

  return (
    <section className="hm-ban" aria-roledescription="carousel" aria-label="Collections">
      <div
        ref={view}
        className={"hm-bn" + (dir < 0 ? " back" : "")}
        onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY, dx: 0, on: false, hist: [{ x: e.clientX, t: e.timeStamp }] }; }}
        onPointerMove={(e) => {
          const d = drag.current; if (!d) return;
          const dx = e.clientX - d.x, dy = e.clientY - d.y;
          if (!d.on) {
            if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { drag.current = null; return; } // a page scroll
            if (Math.abs(dx) < 8) return;
            d.on = true; view.current?.classList.add("dragging");
          }
          d.dx = dx; d.hist.push({ x: e.clientX, t: e.timeStamp }); if (d.hist.length > 8) d.hist.shift();
          setDrag(dx);
        }}
        onPointerUp={end}
        onPointerCancel={end}
      >
        {BANNERS.map((b, k) => (
          <Link
            key={b.src}
            href={b.href}
            className={"hm-bn-slide" + (k === i ? " on" : "") + (k === prev ? " leaving" : "") + (k === i && prev !== null ? " entering" : "")}
            aria-hidden={k !== i}
            tabIndex={k === i ? 0 : -1}
            aria-label={b.alt}
            draggable={false}
            onClick={(e) => { if (moved.current) e.preventDefault(); }}
          >
            <span className="hm-bn-pic" key={k === i ? `on-${cycle}` : "idle"}>
              <Image src={b.src} alt={b.alt} fill sizes="(max-width: 500px) 100vw, 420px" priority={k === 0} draggable={false} />
            </span>
          </Link>
        ))}
      </div>
      <div className="hm-ban-dots" role="tablist">
        {BANNERS.map((b, k) => (
          <button key={b.src} role="tab" aria-selected={k === i} aria-label={`Banner ${k + 1}`} className={k === i ? "on" : ""} onClick={() => go(k)}>
            <i key={`${cycle}-${k === i}`} className={k === i ? "run" : undefined} style={{ animationDuration: `${HOLD}ms` }} />
          </button>
        ))}
      </div>
    </section>
  );
}
