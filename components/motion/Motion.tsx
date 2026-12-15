"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { burstFrom, shower } from "./petals";

/** One observer for the whole site: reveals [data-reveal] and [data-stagger] elements as they
 *  scroll into view, and moves [data-parallax] elements. Works inside the app's scroll container too. */
export function MotionRoot() {
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("rv");
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal],[data-stagger]").forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) show(e.target); }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    let queued = 0;
    const pending = new Set<HTMLElement>();
    const show = (el: Element) => { el.classList.add("in"); io.unobserve(el); pending.delete(el as HTMLElement); };
    // geometric check as well, so reveals still fire where IntersectionObserver is throttled
    const check = () => {
      const vh = window.innerHeight;
      pending.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < vh * 0.94 && r.bottom > 0 && (r.width || r.height)) show(el); });
    };
    const scan = () => {
      queued = 0;
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in), [data-stagger]:not(.in)").forEach((el) => {
        if (pending.has(el)) return;
        if (el.hasAttribute("data-stagger")) Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(Math.min(i, 12))));
        pending.add(el);
        io.observe(el);
      });
      check();
    };
    scan();
    const mo = new MutationObserver(() => { if (!queued) { queued = 1; queueMicrotask(scan); } });
    mo.observe(document.body, { childList: true, subtree: true });
    let timer = 0;
    let last = 0;
    const onCheck = () => {
      const t = performance.now();
      if (t - last > 80) { last = t; check(); }
      clearTimeout(timer);
      timer = window.setTimeout(check, 120);
    };
    document.addEventListener("scroll", onCheck, { capture: true, passive: true });

    // parallax
    let ticking = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = () => {
      ticking = false;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const f = Number(el.dataset.parallax) || 0.1;
        const off = (r.top + r.height / 2 - vh / 2) * f;
        el.style.setProperty("--py", `${(-off).toFixed(1)}px`);
      });
    };
    const onScroll = () => { if (!ticking && !still) { ticking = true; requestAnimationFrame(move); } };
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll);
    move();
    return () => { io.disconnect(); mo.disconnect(); document.removeEventListener("scroll", onScroll, { capture: true }); document.removeEventListener("scroll", onCheck, { capture: true }); window.removeEventListener("resize", onScroll); clearTimeout(timer); };
  }, [path]);
  return null;
}

/** Count up to a number when it scrolls into view. */
export function CountUp({ to, suffix = "", prefix = "", duration = 1600, decimals = 0 }: { to: number; suffix?: string; prefix?: string; duration?: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / duration);
        setV(to * (1 - Math.pow(2, -10 * k)));
        if (k < 1) raf = requestAnimationFrame(tick); else setV(to);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return <span ref={ref} className="countup">{prefix}{v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

/** Live countdown with digits that roll as they change. */
export function Countdown({ to, compact }: { to: string; compact?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const end = new Date(to).getTime();
  const left = now === null ? null : Math.max(0, end - now);
  const parts = left === null ? ["--", "--", "--", "--"] : [
    Math.floor(left / 86_400_000), Math.floor(left / 3_600_000) % 24, Math.floor(left / 60_000) % 60, Math.floor(left / 1000) % 60,
  ].map((n) => String(n).padStart(2, "0"));
  const labels = compact ? ["d", "h", "m", "s"] : ["days", "hrs", "min", "sec"];
  return (
    <span className={"cd" + (compact ? " compact" : "")} role="timer" aria-label={left === null ? "" : `${parts[0]} days ${parts[1]} hours ${parts[2]} minutes left`}>
      {parts.map((p, k) => (
        <span key={labels[k]} className="cd-unit">
          <span className="cd-num" aria-hidden>{p.split("").map((d, j) => <span key={`${j}-${d}`} className="cd-d">{d}</span>)}</span>
          <span className="cd-l">{labels[k]}</span>
        </span>
      ))}
    </span>
  );
}

/** Fire a petal shower once (per key) when mounted, e.g. on the order confirmation. */
export function Celebrate({ id, host }: { id: string; host?: string }) {
  useEffect(() => {
    const key = "r2s2.celebrated." + id;
    if (sessionStorage.getItem(key)) return;
    const h = host ? document.querySelector<HTMLElement>(host) : null;
    const t = setTimeout(() => {
      sessionStorage.setItem(key, "1");
      shower({ host: h, count: h ? 90 : 160 });
      const seal = document.querySelector("[data-seal]");
      if (seal) setTimeout(() => burstFrom(seal, { host: h, count: 30, power: 11 }), 300);
    }, 250);
    return () => clearTimeout(t);
  }, [id, host]);
  return null;
}
