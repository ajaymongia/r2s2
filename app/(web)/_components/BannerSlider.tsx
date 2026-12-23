"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

/** Website banners from the client's Figma. Headline and button are part of each image, so the whole slide is the link. */
const SLIDES = [
  { n: 1, href: "/collections/thakur-ji", alt: "An expression of divine shringar. Beautifully handcrafted poshak for your Laddu Gopal ji. Explore collection" },
  { n: 3, href: "/collections/poshak", alt: "Crafted for every seva. Thoughtfully made poshak for Laddu Gopal ji. Discover poshak" },
  { n: 7, href: "/collections/new-in", alt: "Where devotion meets craftsmanship. Beautifully crafted poshak for your Thakurji. Explore the edit" },
  { n: 8, href: "/collections/all", alt: "Every detail, made with devotion. Discover the beauty of handcrafted shringar. View the collection" },
  { n: 2, href: "/collections/thakur-ji", alt: "An expression of divine shringar. Beautifully handcrafted poshak for your Laddu Gopal ji. Explore collection" },
  { n: 5, href: "/collections/poshak", alt: "Crafted for every seva. Thoughtfully made poshak for Laddu Gopal ji. Discover poshak" },
  { n: 9, href: "/collections/all", alt: "Every detail, made with devotion. Discover the beauty of handcrafted shringar. Explore the edit" },
  { n: 4, href: "/collections/thakur-ji", alt: "An expression of divine shringar. Beautifully handcrafted poshak for your Laddu Gopal ji. Explore collection" },
  { n: 6, href: "/collections/poshak", alt: "Crafted for every seva. Thoughtfully made poshak for Laddu Gopal ji. Discover poshak" },
];
const DWELL = 6000;

export function BannerSlider() {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => {
    const el = track.current; if (!el) return;
    const n = (i + SLIDES.length) % SLIDES.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  }, []);

  // the dot follows the scroll position, so swipes and trackpad scrolls update it too
  useEffect(() => {
    const el = track.current; if (!el) return;
    const on = () => setAt(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(at + 1), DWELL);
    return () => window.clearTimeout(t);
  }, [at, paused, go]);

  return (
    <section className="bslide" aria-roledescription="carousel" aria-label="R2S2 banners"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="bslide-track" ref={track}>
        {SLIDES.map((s, i) => (
          <Link key={s.n} href={s.href} className="bslide-item" aria-roledescription="slide" aria-label={`${i + 1} of ${SLIDES.length}`} tabIndex={i === at ? 0 : -1}>
            <Image src={`/img/banners/banner-${s.n}.webp`} alt={s.alt} fill sizes="(max-width: 1440px) 100vw, 1440px" priority={i === 0} />
          </Link>
        ))}
      </div>
      <button className="bslide-arrow prev" onClick={() => go(at - 1)} aria-label="Previous banner"><Icon name="arrowLeft" size={20} /></button>
      <button className="bslide-arrow next" onClick={() => go(at + 1)} aria-label="Next banner"><Icon name="arrowRight" size={20} /></button>
      <div className="bslide-dots" role="tablist" aria-label="Choose a banner">
        {SLIDES.map((s, i) => (
          <button key={s.n} role="tab" aria-selected={i === at} aria-label={`Banner ${i + 1}`} className={i === at ? "on" : ""} onClick={() => go(i)}>
            {i === at && !paused && <i key={at} />}
          </button>
        ))}
      </div>
    </section>
  );
}
