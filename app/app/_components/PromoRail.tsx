"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface Promo { id: string; eyebrow: string; title: string; text: string; cta: string; href: string; img: string; bg: string; ink?: string }

/** Horizontal offer banners in the Swiggy manner: wide flat-colour cards, the next one peeking,
 *  moved only by the shopper, never by a timer. Each card holds a product photo on a round plate. */
export function PromoRail({ items, label}: { items: Promo[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);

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




  return (
    <section className="pr" aria-roledescription="carousel" aria-label={label}>
      <div className="pr-track" ref={track}>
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
