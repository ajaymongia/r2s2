"use client";
import { useEffect, useState } from "react";

/* Sticky chapter index: the active chapter is highlighted and the line fills as you read. */
export function StoryRail({ chapters }: { chapters: { id: string; n: string; k: string }[] }) {
  const [on, setOn] = useState(chapters[0]?.id);
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setOn(e.target.id); }), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    const body = document.querySelector(".os-body");
    const onScroll = () => {
      if (!body) return;
      const r = body.getBoundingClientRect();
      setPct(Math.min(1, Math.max(0, (innerHeight * 0.5 - r.top) / r.height)));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); };
  }, [chapters]);
  return (
    <nav className="os-rail" aria-label="Chapters">
      <span className="os-line"><i style={{ transform: `scaleY(${pct})` }} /></span>
      {chapters.map((c) => (
        <a key={c.id} href={`#${c.id}`} className={c.id === on ? "on" : ""} aria-current={c.id === on ? "step" : undefined}>
          <span>{c.n}</span>{c.k}
        </a>
      ))}
    </nav>
  );
}
