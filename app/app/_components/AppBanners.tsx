"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const BANNERS = [
  { src: "/img/banners/laddu-gopal-divine-poshak-m.webp", alt: "Divine Poshak for Laddu Gopal: festive gota-patti and soft mulmul", href: "/app/shop?c=laddu-gopal" },
  { src: "/img/banners/mata-rani-royal-poshak-m.webp", alt: "Royal Poshak for Mata Rani: royal makhmal and warm woollen", href: "/app/shop?c=devi" },
  { src: "/img/banners/laddu-gopal-divine-seva-m.webp", alt: "Divine Seva for Laddu Gopal: sheesham jhula and velvet razai set", href: "/app/shop?c=seva" },
];
const HOLD = 4800;

/** Swipeable banner cards with the next one peeking, auto-advancing until touched. */
export function AppBanners() {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1;
      setI(Math.round(el.scrollLeft / (w + 10)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => go((i + 1) % BANNERS.length), HOLD);
    return () => clearTimeout(id);
  }, [i, held]);

  const go = (k: number) => {
    const el = track.current;
    const card = el?.children[k] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 12, behavior: "smooth" });
  };

  return (
    <section className="hm-ban" aria-roledescription="carousel" aria-label="Collections">
      <div className="hm-ban-track" ref={track} onPointerDown={() => setHeld(true)} onTouchStart={() => setHeld(true)}>
        {BANNERS.map((b, k) => (
          <Link key={b.src} href={b.href} className="hm-ban-card" aria-label={b.alt}>
            <Image src={b.src} alt={b.alt} fill sizes="340px" priority={k === 0} />
          </Link>
        ))}
      </div>
      <div className="hm-ban-dots" role="tablist">
        {BANNERS.map((b, k) => (
          <button key={b.src} role="tab" aria-selected={k === i} aria-label={`Banner ${k + 1}`} className={k === i ? "on" : ""} onClick={() => { setHeld(true); go(k); }}>
            <i key={k === i && !held ? `run-${i}` : "idle"} className={k === i && !held ? "run" : undefined} />
          </button>
        ))}
      </div>
    </section>
  );
}
