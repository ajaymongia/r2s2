"use client";
import Link from "next/link";
import { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

export interface Banner { src: string; mobileSrc?: string; alt: string; href: string; label: string }

const HOLD = 5500; // ms each banner stays before sliding on

/** Full-width banner carousel. Slides move right to left and loop seamlessly (the first banner is cloned at the end). */
export function BannerHero({ banners }: { banners: Banner[] }) {
  const n = banners.length;
  const [i, setI] = useState(0); // 0..n, where n is the clone of 0
  const [anim, setAnim] = useState(true);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar
  const drag = useRef<{ x: number; dx: number } | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const go = useCallback((to: number) => {
    if (busy.current) return;
    if (to < 0) {
      // jump to the clone of the first banner without animating, then slide back one
      busy.current = true;
      setAnim(false); setI(n);
      requestAnimationFrame(() => requestAnimationFrame(() => { setAnim(true); setI(n - 1); }));
    } else {
      busy.current = true;
      setAnim(true); setI(Math.min(to, n));
    }
    setCycle((c) => c + 1);
  }, [n]);

  const onEnd = () => {
    busy.current = false;
    if (i === n) { setAnim(false); setI(0); }
  };

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setTimeout(() => go(i + 1), HOLD);
    return () => clearTimeout(t);
  }, [i, paused, go, n, cycle]);

  useEffect(() => {
    const vis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  const shown = i % n;
  const slides = [...banners, banners[0]];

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
        className="bh-view"
        onPointerDown={(e) => { drag.current = { x: e.clientX, dx: 0 }; }}
        onPointerMove={(e) => { if (drag.current) { drag.current.dx = e.clientX - drag.current.x; if (track.current) track.current.style.setProperty("--drag", `${drag.current.dx}px`); } }}
        onPointerUp={() => {
          const dx = drag.current?.dx ?? 0; drag.current = null;
          track.current?.style.setProperty("--drag", "0px");
          if (dx < -50) go(i + 1); else if (dx > 50) go(i - 1);
        }}
        onPointerCancel={() => { drag.current = null; track.current?.style.setProperty("--drag", "0px"); }}
      >
        <div
          ref={track}
          className={"bh-track" + (anim ? "" : " no-anim")}
          style={{ ["--i" as string]: i }}
          onTransitionEnd={(e) => { if (e.target === e.currentTarget) onEnd(); }}
        >
          {slides.map((b, k) => (
            <Link
              key={k}
              href={b.href}
              className={"bh-slide" + (k === i ? " on" : "")}
              aria-hidden={k !== i}
              tabIndex={k === i ? 0 : -1}
              aria-label={`${b.label}: ${b.alt}`}
              draggable={false}
              onClick={(e) => { if (Math.abs(drag.current?.dx ?? 0) > 8) e.preventDefault(); }}
            >
              <BannerPicture b={b} alt={k < n ? b.alt : ""} priority={k === 0} />
            </Link>
          ))}
        </div>
      </div>

      {n > 1 && (
        <>
          <button className="bh-arrow prev" aria-label="Previous banner" onClick={() => go(i - 1)}><Icon name="chevronLeft" size={22} /></button>
          <button className="bh-arrow next" aria-label="Next banner" onClick={() => go(i + 1)}><Icon name="chevronRight" size={22} /></button>
          <div className="bh-dots" role="tablist" aria-label="Choose a banner">
            {banners.map((b, k) => (
              <button
                key={b.src}
                role="tab"
                aria-selected={k === shown}
                aria-label={b.label}
                className={k === shown ? "on" : ""}
                onClick={() => k !== shown && go(k === 0 && i === n - 1 ? n : k)}
              >
                <i key={`${cycle}-${k === shown}`} style={{ animationDuration: `${HOLD}ms` }} />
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
