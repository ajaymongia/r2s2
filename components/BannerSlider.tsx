"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import type { Slide } from "@/lib/banners";

/** Banners from the client's Figma. Headline and button are part of each image, so the whole slide is the link. */
const DWELL = 6000;

export function BannerSlider({ slides, className = "", sizes, label = "R2S2 banners" }: { slides: Slide[]; className?: string; sizes: string; label?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => {
    const el = track.current; if (!el || !el.clientWidth) return;
    const n = (i + slides.length) % slides.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  }, [slides.length]);

  // the dot follows the scroll position, so swipes and trackpad scrolls update it too
  useEffect(() => {
    const el = track.current; if (!el) return;
    const on = () => setAt(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!track.current?.clientWidth) return; // hidden at this screen size
    const t = window.setTimeout(() => go(at + 1), DWELL);
    return () => window.clearTimeout(t);
  }, [at, paused, go]);

  return (
    <section className={`bslide ${className}`} aria-roledescription="carousel" aria-label={label}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}>
      <div className="bslide-track" ref={track}>
        {slides.map((s, i) => (
          <Link key={s.src} href={s.href} className="bslide-item" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} tabIndex={i === at ? 0 : -1}>
            <Image src={s.src} alt={s.alt} fill sizes={sizes} priority={i === 0} loading={i === 0 ? undefined : "lazy"} />
          </Link>
        ))}
      </div>
      <button className="bslide-arrow prev" onClick={() => go(at - 1)} aria-label="Previous banner"><Icon name="arrowLeft" size={20} /></button>
      <button className="bslide-arrow next" onClick={() => go(at + 1)} aria-label="Next banner"><Icon name="arrowRight" size={20} /></button>
      <div className="bslide-dots" role="tablist" aria-label="Choose a banner">
        {slides.map((s, i) => (
          <button key={s.src} role="tab" aria-selected={i === at} aria-label={`Banner ${i + 1}`} className={i === at ? "on" : ""} onClick={() => go(i)}>
            {i === at && !paused && <i key={at} />}
          </button>
        ))}
      </div>
    </section>
  );
}
