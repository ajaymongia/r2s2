"use client";
import Link from "next/link";
import { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

export interface Banner { src: string; mobileSrc?: string; alt: string; href: string; label: string }

const HOLD = 6000; // ms each banner stays before the next one is revealed
const DUR = 1150; // reveal length, matches .bh-slide animations in web-header.css

/** Full-width banner carousel. Banners are stacked: the next one wipes in from the side it comes from while its
 *  photo settles from a slight zoom, and the one leaving drifts back and dims. A drag pulls the photo with the
 *  finger; let go fast or far enough and it moves on in that direction. */
export function BannerHero({ banners }: { banners: Banner[] }) {
  const n = banners.length;
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar
  const drag = useRef<{ x: number; dx: number; t: number; hist: { x: number; t: number }[] } | null>(null);
  const view = useRef<HTMLDivElement>(null);
  const lock = useRef(0);
  const moved = useRef(false); // a drag just ended: swallow the click it produces

  const go = useCallback((to: number, d?: 1 | -1) => {
    const next = ((to % n) + n) % n;
    if (next === i || performance.now() < lock.current) return;
    lock.current = performance.now() + DUR * 0.55; // a new reveal may start once this one is half way
    setDir(d ?? (to > i ? 1 : -1));
    setPrev(i);
    setI(next);
    setCycle((c) => c + 1);
  }, [i, n]);

  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), DUR + 50);
    return () => clearTimeout(t);
  }, [prev, cycle]);

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setTimeout(() => go(i + 1, 1), HOLD);
    return () => clearTimeout(t);
  }, [i, paused, go, n, cycle]);

  useEffect(() => {
    const vis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  const setDrag = (dx: number) => view.current?.style.setProperty("--drag", `${dx}px`);
  const endDrag = (e: React.PointerEvent) => {
    const d = drag.current; drag.current = null;
    if (!d) return;
    if (view.current?.classList.contains("dragging")) { moved.current = true; setTimeout(() => { moved.current = false; }, 60); }
    view.current?.classList.remove("dragging");
    setDrag(0);
    const last = d.hist[d.hist.length - 1], old = d.hist.find((h) => last.t - h.t < 100) ?? d.hist[0];
    const v = e.timeStamp - last.t > 80 || last.t === old.t ? 0 : ((last.x - old.x) / (last.t - old.t)) * 1000; // px/s
    const projected = d.dx + (v / 1000) * 0.998 / (1 - 0.998); // where the flick would come to rest
    const w = view.current?.offsetWidth ?? 1000;
    if (projected < -w * 0.25) go(i + 1, 1); else if (projected > w * 0.25) go(i - 1, -1);
  };

  return (
    <section
      className={"bh" + (paused ? " paused" : "")}
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={view}
        className={"bh-view" + (dir < 0 ? " back" : "")}
        onPointerDown={(e) => { if (e.button !== 0) return; drag.current = { x: e.clientX, dx: 0, t: e.timeStamp, hist: [{ x: e.clientX, t: e.timeStamp }] }; }}
        onPointerMove={(e) => {
          const d = drag.current; if (!d) return;
          d.dx = e.clientX - d.x;
          if (Math.abs(d.dx) > 6) view.current?.classList.add("dragging");
          d.hist.push({ x: e.clientX, t: e.timeStamp }); if (d.hist.length > 8) d.hist.shift();
          setDrag(d.dx);
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {banners.map((b, k) => (
          <Link
            key={b.src}
            href={b.href}
            className={"bh-slide" + (k === i ? " on" : "") + (k === prev ? " leaving" : "") + (k === i && prev !== null ? " entering" : "")}
            aria-hidden={k !== i}
            tabIndex={k === i ? 0 : -1}
            aria-label={`${b.label}: ${b.alt}`}
            draggable={false}
            onClick={(e) => { if (moved.current) e.preventDefault(); }}
          >
            <span className="bh-pic" key={k === i ? `on-${cycle}` : "idle"}><BannerPicture b={b} alt={b.alt} priority={k === 0} /></span>
          </Link>
        ))}
      </div>

      {n > 1 && (
        <>
          <button className="bh-arrow prev" aria-label="Previous banner" onClick={() => go(i - 1, -1)}><Icon name="chevronLeft" size={22} /></button>
          <button className="bh-arrow next" aria-label="Next banner" onClick={() => go(i + 1, 1)}><Icon name="chevronRight" size={22} /></button>
          <div className="bh-dots" role="tablist" aria-label="Choose a banner">
            {banners.map((b, k) => (
              <button key={b.src} role="tab" aria-selected={k === i} aria-label={b.label} className={k === i ? "on" : ""} onClick={() => go(k)}>
                <i key={`${cycle}-${k === i}`} style={{ animationDuration: `${HOLD}ms` }} />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

/** Wide banner on desktop, portrait banner on phones (art direction with <picture>). */
function BannerPicture({ b, alt, priority }: { b: Banner; alt: string; priority: boolean }) {
  const common = { alt, fill: true, sizes: "100vw", priority, draggable: false } as const;
  const { props: desk } = getImageProps({ ...common, src: b.src });
  const mob = b.mobileSrc ? getImageProps({ ...common, src: b.mobileSrc }).props : null;
  return (
    <picture>
      {mob && <source media="(max-width: 700px)" srcSet={mob.srcSet} sizes={mob.sizes} />}
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props come from getImageProps */}
      <img {...desk} />
    </picture>
  );
}
