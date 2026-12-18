"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface Promo { id: string; eyebrow: string; title: string; text: string; cta: string; href: string; img: string; bg: string; ink?: string }

/** Horizontal offer banners in the Swiggy manner: wide flat-colour cards, the next one peeking,
 *  auto-advancing until the shopper touches them. Each card holds a product photo on a round plate. */
export function PromoRail({ items, label, hold = 4200 }: { items: Promo[]; label: string; hold?: number }) {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(false);
  const held = touched || !visible;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const f = () => {
      const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1;
      setI(Math.min(items.length - 1, Math.round(el.scrollLeft / (w + 12))));
    };
    el.addEventListener("scroll", f, { passive: true });
    return () => el.removeEventListener("scroll", f);
  }, [items.length]);

  useEffect(() => {
    if (held || items.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => go((i + 1) % items.length), hold);
    return () => clearTimeout(id);
  }, [i, held, items.length, hold]);

  // only start moving once the rail is on screen, so the shopper sees the first card first
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (k: number) => {
    const el = track.current;
    const card = el?.children[k] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
  };

  return (
    <section className="pr" aria-roledescription="carousel" aria-label={label}>
      <div className="pr-track" ref={track} onPointerDown={() => setTouched(true)} onTouchStart={() => setTouched(true)}>
        {items.map((p) => (
          <Link key={p.id} href={p.href} className="pr-card" style={{ ["--bg" as string]: p.bg, ["--ink" as string]: p.ink ?? "#fff" }}>
            <span className="pr-copy">
              <em>{p.eyebrow}</em>
              <b>{p.title}</b>
              <span>{p.text}</span>
              <i>{p.cta}</i>
            </span>
            <span className="pr-plate"><Image src={p.img} alt="" fill sizes="140px" /></span>
          </Link>
        ))}
      </div>
      <div className="pr-dots" aria-hidden>{items.map((p, k) => <span key={p.id} className={k === i ? "on" : ""} />)}</div>
    </section>
  );
}
