"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";
import { Mandala, Toran, ZariBand } from "@/components/Ornament";
import { cannons } from "@/components/motion/petals";

export interface Slide { eyebrow: string; title: string; body: string; cta: { label: string; href: string }; alt: { label: string; href: string }; imgs: [string, string]; tone: "kumkum" | "indigo" | "haldi"; note: string; caption: string }

/* deterministic "random" so server and client agree */
const DUST = Array.from({ length: 16 }, (_, i) => ({ l: (i * 37) % 100, t: (i * 61) % 100, s: 2 + ((i * 7) % 4), d: (i * 0.73) % 9, dur: 9 + ((i * 5) % 7) }));

export function Hero({ slides }: { slides: Slide[] }) {
  const [[i, prev], setPair] = useState<[number, number | null]>([0, null]);
  const [paused, setPaused] = useState(false);
  const [doors, setDoors] = useState<"closed" | "opening" | "gone">("closed");
  const setI = (n: number) => setPair(([cur]) => (n === cur ? [cur, null] : [n, cur]));

  useEffect(() => {
    if (paused || doors !== "gone") return;
    const t = setTimeout(() => setPair(([cur]) => [(cur + 1) % slides.length, cur]), 7000);
    return () => clearTimeout(t);
  }, [i, paused, slides.length, doors]);

  useEffect(() => {
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (root.classList.contains("doors-seen") || still) { root.classList.add("doors-seen"); setDoors("gone"); return; }
    const a = setTimeout(() => { setDoors("opening"); cannons({ count: 70 }); }, 650);
    const b = setTimeout(() => { setDoors("gone"); root.classList.add("doors-seen"); try { sessionStorage.setItem("r2s2.doors", "1"); } catch { /* private mode */ } }, 2500);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  const skip = () => { setDoors("gone"); document.documentElement.classList.add("doors-seen"); try { sessionStorage.setItem("r2s2.doors", "1"); } catch { /* */ } };

  return (
    <section className={"hero" + (doors === "closed" ? " hero-wait" : "")} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      {slides.map((s, k) => (
        <div key={k} className={`hero-slide tone-${s.tone}` + (k === i ? " on" : k === prev ? " prev" : "")} aria-hidden={k !== i}>
          <div className="hero-copy">
            <Mandala className="hero-mandala" />
            <span className="hero-dust" aria-hidden>{DUST.map((d, j) => <i key={j} style={{ left: `${d.l}%`, top: `${d.t}%`, width: d.s, height: d.s, animationDelay: `${d.d}s`, animationDuration: `${d.dur}s` }} />)}</span>
            <p className="eyebrow">{s.eyebrow}</p>
            <h1 aria-label={s.title}>{s.title.split(" ").map((w, j) => <span key={j} className="hw" aria-hidden><span style={{ ["--w" as string]: j }}>{w}</span></span>)}</h1>
            <p className="hero-body">{s.body}</p>
            <div className="hero-cta">
              <Link href={s.cta.href} className="btn btn-light btn-shine" tabIndex={k === i ? 0 : -1}>{s.cta.label} <Icon name="arrowRight" size={18} /></Link>
              <Link href={s.alt.href} className="btn btn-ghost-light" tabIndex={k === i ? 0 : -1}>{s.alt.label}</Link>
            </div>
            <p className="hero-note"><Icon name="calendar" size={16} /> {s.note}</p>
          </div>
          <div className="hero-media">
            <div className="hero-main"><div className="hero-par" data-parallax="0.08"><Image src={s.imgs[0]} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" priority={k === 0} /></div></div>
            <div className="hero-side">
              <Image src={s.imgs[1]} alt="" fill sizes="(max-width: 900px) 40vw, 20vw" priority={k === 0} />
              <span className="hero-side-frame" aria-hidden />
            </div>
            <span className="hero-cap">{s.caption}</span>
          </div>
        </div>
      ))}
      <Toran id="hero-toran" className="hero-toran" />
      <div className="hero-dots" role="tablist">
        {slides.map((s, k) => (
          <button key={k} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={k === i ? "on" + (paused ? " paused" : "") : ""}>
            <span className="hd-n">0{k + 1}</span><span className="hd-t">{s.eyebrow.split("·")[0]}</span><i><b /></i>
          </button>
        ))}
      </div>

      {doors !== "gone" && (
        <div className={"doors" + (doors === "opening" ? " open" : "")} onClick={skip} role="presentation">
          <span className="doors-light" />
          <div className="door l"><ZariBand id="door-zari-l" className="door-zari" tone="#D9B45A" /><span className="door-studs" /><span className="door-mark"><Mark size={150} color="#E9C46A" bg="#5C0F1E" /></span><span className="door-ring" /></div>
          <div className="door r"><ZariBand id="door-zari-r" className="door-zari" tone="#D9B45A" /><span className="door-studs" /><span className="door-mark"><Mark size={150} color="#E9C46A" bg="#5C0F1E" /></span><span className="door-ring" /></div>
          <p className="doors-say"><span className="deva">जय श्री राधे</span><em>Opening the darshan</em></p>
        </div>
      )}
    </section>
  );
}
