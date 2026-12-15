"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";
import { Mandala } from "@/components/Ornament";

export interface Slide { eyebrow: string; title: string; body: string; cta: { label: string; href: string }; alt: { label: string; href: string }; imgs: [string, string]; tone: "kumkum" | "indigo" | "haldi"; note: string; caption: string; pos?: string }

/* ---------- Loader: ivory, the mark, a lotus circle opening, 00 → 100, then a circular mask reveal ---------- */
function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    const t0 = performance.now();
    const D = 1500;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / D);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else { setOut(true); setTimeout(onDone, 900); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);
  const steps = [0, 25, 50, 75, 100];
  return (
    <div className={"ld" + (out ? " out" : "")} aria-hidden>
      <span className="ld-bloom" />
      <div className="ld-in">
        <span className="ld-mark"><Mark size={120} /></span>
        <span className="ld-word">R2S2</span>
      </div>
      <div className="ld-progress">
        <span className="ld-steps">{steps.map((s) => <i key={s} className={n >= s ? "on" : ""}>{String(s).padStart(2, "0")}</i>)}</span>
        <span className="ld-bar"><b style={{ width: `${n}%` }} /></span>
        <span className="ld-n">{String(n).padStart(2, "0")}</span>
      </div>
    </div>
  );
}

/* ---------- Cinematic hero: full-bleed photo, staggered lines, cursor drift, magnetic CTAs,
   scroll cue; on scroll the frame scales down and rounds into the page (CSS scroll timeline). ---------- */
export function Hero({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState<boolean | null>(true);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = document.documentElement.classList.contains("ld-skip");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(!(seen || still));
    try { sessionStorage.setItem("r2s2.loader", "1"); } catch { /* */ }
  }, []);

  useEffect(() => {
    if (paused || loading !== false) return;
    const t = setTimeout(() => setI((c) => (c + 1) % slides.length), 8000);
    return () => clearTimeout(t);
  }, [i, paused, loading, slides.length]);

  /* Atelier split: one oxblood panel for the words, one photograph for the piece */
  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <section className={"ha" + (loading === false ? " ready" : "")} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label="This season at R2S2">
        <div className="ha-panel">
          <Mandala className="chakra chakra-hero" />
          <div className="ha-copy">
            {slides.map((s, k) => (
              <div key={k} className={"ha-slide" + (k === i ? " on" : "")} aria-hidden={k !== i}>
                <p className="ha-label">{s.eyebrow}</p>
                <h1>{s.title}</h1>
                <p className="ha-body">{s.body}</p>
                <div className="ha-cta">
                  <Link href={s.cta.href} className="ha-btn" tabIndex={k === i ? 0 : -1}>{s.cta.label}</Link>
                  <Link href={s.alt.href} className="ha-link" tabIndex={k === i ? 0 : -1}>{s.alt.label} <Icon name="arrowRight" size={16} /></Link>
                </div>
              </div>
            ))}
          </div>
          <div className="ha-foot">
            <span className="ha-count" aria-hidden><b>{String(i + 1).padStart(2, "0")}</b> / {String(slides.length).padStart(2, "0")}</span>
            <div className="ha-dots" role="tablist" aria-label="Choose an edit">
              {slides.map((s, k) => (
                <button key={k} role="tab" aria-selected={k === i} aria-label={s.eyebrow} onClick={() => setI(k)} className={k === i ? "on" + (paused ? " paused" : "") : ""}><i /></button>
              ))}
            </div>
          </div>
        </div>
        <div className="ha-media" aria-hidden>
          {slides.map((s, k) => (
            <div key={k} className={"ha-photo" + (k === i ? " on" : "")}>
              <Image src={s.imgs[0]} alt="" fill sizes="(max-width: 900px) 100vw, 58vw" priority={k === 0} style={s.pos ? { objectPosition: s.pos } : undefined} />
            </div>
          ))}
          <p className="ha-cap" key={i}>{slides[i].caption}</p>
        </div>
      </section>
    </>
  );
}
