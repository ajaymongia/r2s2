"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { haptic, project, reducedMotion, rubberband, spring } from "./motion";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { Mark } from "@/components/Logo";
import { Splash } from "./Splash";
import { TabIcon, type TabIconName } from "./TabIcon";

const TABS: { href: string; icon: TabIconName; en: string; hi: string }[] = [
  { href: "/app", icon: "home", en: "Home", hi: "होम" },
  { href: "/app/shop", icon: "categories", en: "Categories", hi: "श्रेणियाँ" },
  { href: "/app/orders", icon: "orders", en: "My Orders", hi: "ऑर्डर" },
  { href: "/app/bag", icon: "bag", en: "Bag", hi: "बैग" },
  { href: "/app/account", icon: "account", en: "Account", hi: "खाता" },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { ready, onboarded, count, lang, toast } = useStore();
  const [time, setTime] = useState("9:41");
  const [splash, setSplash] = useState(true);
  /* Inside the Android app (the APK adds "R2S2App" to the user agent) the screens follow Android:
     the system back gesture instead of an edge swipe, Material transitions, ripples and the native splash. */
  const [android, setAndroid] = useState(false);
  useEffect(() => {
    const a = /R2S2App/.test(navigator.userAgent);
    setAndroid(a);
    document.documentElement.classList.toggle("is-android", a);
    if (a) setSplash(false); // the native splash already showed the logo
  }, []);
  /* Material ripple: a soft circle grows from the touch point on anything tappable */
  useEffect(() => {
    if (!android) return;
    const down = (e: PointerEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button, [role=button], [role=tab], label");
      if (!t || t.closest(".bslide-track, input, textarea, select") || (t as HTMLButtonElement).disabled) return;
      const r = t.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
      const cs = getComputedStyle(t);
      if (cs.position === "static") t.style.position = "relative";
      if (cs.overflow === "visible") t.style.overflow = "hidden";
      const dot = document.createElement("span");
      dot.className = "rp";
      dot.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      t.appendChild(dot);
      const end = () => { dot.classList.add("out"); setTimeout(() => dot.remove(), 300); };
      window.addEventListener("pointerup", end, { once: true });
      window.addEventListener("pointercancel", end, { once: true });
    };
    document.addEventListener("pointerdown", down, { passive: true });
    return () => document.removeEventListener("pointerdown", down);
  }, [android]);

  /* Tab bar: the lens answers on press, and can be dragged across the bar like iOS; let go to switch. */
  const lens = useRef<HTMLSpanElement>(null);
  const scrub = useRef({ x0: 0, id: -1, moved: false, last: -1 });
  const slotAt = (nav: HTMLElement, x: number) => {
    const r = nav.getBoundingClientRect();
    return Math.min(TABS.length - 1, Math.max(0, (x - r.left - 6) / ((r.width - 12) / TABS.length) - 0.5));
  };
  const setLens = (ti: number, live: boolean) => {
    const l = lens.current; if (!l) return;
    l.classList.toggle("scrub", live);
    l.style.setProperty("--ti", String(ti));
    l.style.opacity = "1";
  };
  const tabDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    scrub.current = { x0: e.clientX, id: e.pointerId, moved: false, last: Math.round(slotAt(e.currentTarget, e.clientX)) };
    setLens(Math.round(slotAt(e.currentTarget, e.clientX)), false);
  };
  const tabMove = (e: React.PointerEvent<HTMLElement>) => {
    const t = scrub.current;
    if (t.id !== e.pointerId) return;
    if (!t.moved && Math.abs(e.clientX - t.x0) < 8) return;
    if (!t.moved) { t.moved = true; e.currentTarget.setPointerCapture(e.pointerId); }
    const ti = slotAt(e.currentTarget, e.clientX);
    setLens(ti, true);
    const near = Math.round(ti);
    if (near !== t.last) { t.last = near; haptic(4); }
  };
  const tabUp = (e: React.PointerEvent<HTMLElement>) => {
    const t = scrub.current;
    if (t.id !== e.pointerId) return;
    t.id = -1;
    const i = Math.round(slotAt(e.currentTarget, e.clientX));
    setLens(i, false);
    if (t.moved && TABS[i]) router.push(TABS[i].href);
  };
  const tabCancel = () => {
    scrub.current.id = -1;
    const i = TABS.findIndex((x) => path === x.href || (x.href !== "/app" && path.startsWith(x.href)));
    setLens(Math.max(0, i), false);
  };

  useEffect(() => {
    if (ready && !onboarded && path !== "/app/welcome" && path !== "/app/login") router.replace("/app/welcome");
  }, [ready, onboarded, path, router]);

  /* ---- page transitions: push slides in from the right, back slides in from the left, tabs cross-fade ---- */
  const screen = useRef<HTMLDivElement>(null);
  const navDir = useRef<"push" | "pop" | "none">("push");
  const prevPath = useRef(path);
  const depth = useRef(0);
  useEffect(() => {
    const f = () => { navDir.current = "pop"; };
    window.addEventListener("popstate", f);
    return () => window.removeEventListener("popstate", f);
  }, []);
  useLayoutEffect(() => {
    const el = screen.current;
    if (!el) return;
    const from = prevPath.current;
    prevPath.current = path;
    el.scrollTo({ top: 0 });
    el.style.transform = "";
    el.classList.remove("swiping");
    if (from === path) return;
    const dir = navDir.current;
    navDir.current = "push";
    depth.current = dir === "push" ? depth.current + 1 : Math.max(0, depth.current - 1);
    const isTab = (p: string) => TABS.some((t) => t.href === p);
    const fade = dir === "none" || reducedMotion() || (dir === "push" && isTab(path) && isTab(from));
    const droid = document.documentElement.classList.contains("is-android");
    const kf = fade ? [{ opacity: 0 }, { opacity: 1 }]
      : droid ? (dir === "pop" ? [{ transform: "translate3d(0,-2%,0)", opacity: 0 }, { transform: "none", opacity: 1 }]
        : [{ transform: "translate3d(0,6%,0)", opacity: 0 }, { transform: "none", opacity: 1 }])
      : dir === "pop" ? [{ transform: "translate3d(-24%,0,0)", opacity: 0.5 }, { transform: "none", opacity: 1 }]
      : [{ transform: "translate3d(36%,0,0)", opacity: 0 }, { transform: "none", opacity: 1 }];
    el.animate(kf, { duration: fade ? 200 : droid ? 300 : 440, easing: droid ? "cubic-bezier(.2, 0, 0, 1)" : "cubic-bezier(.2, .9, .25, 1)" });
  }, [path]);

  /* ---- scroll progress drives the glass nav bars and the large-title hand-off (--sy, 0 to 1) ---- */
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    let raf = 0;
    const f = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      el.style.setProperty("--sy", String(Math.min(1, Math.max(0, el.scrollTop / 64)).toFixed(3)));
      el.classList.toggle("is-scrolled", el.scrollTop > 2);
    }); };
    f();
    el.addEventListener("scroll", f, { passive: true });
    return () => { el.removeEventListener("scroll", f); cancelAnimationFrame(raf); };
  }, [ready]);

  /* ---- edge swipe back, like iOS: pull the page right from the left edge ---- */
  const canBack = path.startsWith("/app/p/") || path.startsWith("/app/checkout") || path === "/app/thakurji";
  const [edge, setEdge] = useState(false);
  useEffect(() => {
    const ios = /iP(hone|ad|od)/.test(navigator.userAgent);
    const standalone = window.matchMedia("(display-mode: standalone)").matches;
    const droidApp = /R2S2App/.test(navigator.userAgent);
    setEdge(!droidApp && (!ios || standalone)); // iOS Safari and Android's back gesture already own this edge
  }, []);
  const sw = useRef({ x0: 0, y0: 0, id: -1, on: false, dx: 0, hist: [] as { x: number; t: number }[], stop: () => {} });
  const hint = useRef<HTMLSpanElement>(null);
  const paintSwipe = (dx: number) => {
    const el = screen.current; if (!el) return;
    sw.current.dx = dx;
    el.style.transform = `translate3d(${dx}px,0,0)`;
    const p = Math.min(1, dx / (el.offsetWidth * 0.4));
    if (hint.current) { hint.current.style.opacity = String(Math.min(1, dx / 40)); hint.current.classList.toggle("go", p >= 1); hint.current.style.transform = `translate3d(${Math.min(dx * 0.35, 36)}px,-50%,0) scale(${0.8 + 0.2 * p})`; }
  };
  const endSwipe = () => {
    const el = screen.current;
    if (el) { el.style.transform = ""; el.classList.remove("swiping"); }
    if (hint.current) { hint.current.style.opacity = "0"; hint.current.classList.remove("go"); }
  };
  const edgeDown = (e: React.PointerEvent<HTMLElement>) => {
    sw.current.stop();
    Object.assign(sw.current, { x0: e.clientX, y0: e.clientY, id: e.pointerId, on: false, hist: [{ x: e.clientX, t: e.timeStamp }] });
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const edgeMove = (e: React.PointerEvent<HTMLElement>) => {
    const t = sw.current, el = screen.current;
    if (t.id !== e.pointerId || !el) return;
    const dx = e.clientX - t.x0, dy = e.clientY - t.y0;
    if (!t.on) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) { t.id = -1; return; } // a vertical move is a scroll, let it go
      t.on = true;
      el.style.setProperty("--st", el.scrollTop + "px"); // keep fixed bars in place while the page moves
      el.classList.add("swiping");
    }
    t.hist.push({ x: e.clientX, t: e.timeStamp }); if (t.hist.length > 8) t.hist.shift();
    paintSwipe(dx < 0 ? rubberband(dx, el.offsetWidth) : dx);
  };
  const edgeUp = (e: React.PointerEvent<HTMLElement>) => {
    const t = sw.current, el = screen.current;
    if (t.id !== e.pointerId || !el) return;
    t.id = -1;
    if (!t.on) return;
    const last = t.hist[t.hist.length - 1], old = t.hist.find((h) => last.t - h.t < 100) ?? t.hist[0];
    const v = e.timeStamp - last.t > 80 || last.t === old.t ? 0 : ((last.x - old.x) / (last.t - old.t)) * 1000;
    const w = el.offsetWidth;
    if (t.dx + project(v) > w * 0.5 && v > -200) {
      haptic(6);
      t.stop = spring(t.dx, w, paintSwipe, { damping: 1, response: 0.28, velocity: Math.max(v, 0) }, () => {
        navDir.current = "none";
        if (depth.current > 0) router.back(); else router.push(path.startsWith("/app/checkout") ? "/app/bag" : path === "/app/thakurji" ? "/app/account" : "/app/shop");
      });
    } else {
      t.stop = spring(t.dx, 0, paintSwipe, { damping: Math.abs(v) > 300 ? 0.8 : 1, response: 0.3, velocity: v }, endSwipe);
    }
  };

  useEffect(() => {
    const f = () => setTime(new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: false }));
    f();
    const id = setInterval(f, 30_000);
    return () => clearInterval(id);
  }, []);

  const dark = path.startsWith("/app/darshan");
  const hideTabs = path.startsWith("/app/p/") || path === "/app/welcome" || path === "/app/login" || path.startsWith("/app/order/") || path.startsWith("/app/checkout");
  const active = (href: string) => (href === "/app" ? path === "/app" : path.startsWith(href));

  return (
    <div className="m-stage">
      <aside className="m-aside">
        <Link href="/" className="m-aside-back"><Icon name="arrowLeft" size={16} /> Website</Link>
        <Mark size={96} />
        <h1>The R2S2 app</h1>
        <p>For the daily seva, not just the shopping. Built mobile-first for the homes that dress their Thakurji every morning.</p>
        <ul>
          <li><Icon name="calendar" size={18} /> Festival dates with order-by dates</li>
          <li><Icon name="lotus" size={18} /> My Thakurji: sizes, wardrobe, weekly plan</li>
          <li><Icon name="play" size={18} /> Darshan: today’s poshak, shoppable</li>
          <li><Icon name="video" size={18} /> Free video sizing consults</li>
          <li><Icon name="upi" size={18} /> UPI-first checkout: UPI, cards, netbanking</li>
        </ul>
        <p className="m-aside-note">Interactive prototype. Your bag and Thakurji profile are shared with the website.</p>
      </aside>
      <div className="m-device">
        <div className="m-notch" aria-hidden />
        <div className={"m-status" + " light"} aria-hidden>
          <span>{time}</span>
          <span className="m-status-r">
            <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="currentColor" /><rect x="4.5" y="5" width="3" height="6" rx="1" fill="currentColor" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="currentColor" /><rect x="13.5" y="0" width="3" height="11" rx="1" fill="currentColor" /></svg>
            <svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.5" stroke="currentColor" opacity=".4" fill="none" /><rect x="2" y="2" width="15" height="8" rx="2" fill="currentColor" /><rect x="23" y="4" width="1.5" height="4" rx=".75" fill="currentColor" opacity=".4" /></svg>
          </span>
        </div>
        <div ref={screen} className={"m-screen" + (dark ? " dark" : "") + (hideTabs ? " no-tabs" : "")} id="m-screen">
          {ready ? children : <div className="m-splash"><Mark size={96} /></div>}
        </div>
        {canBack && edge && <span className="m-edge" aria-hidden onPointerDown={edgeDown} onPointerMove={edgeMove} onPointerUp={edgeUp} onPointerCancel={edgeUp} />}
        {canBack && !android && <span ref={hint} className="m-back-hint" aria-hidden><Icon name="chevronLeft" size={20} stroke={2} /></span>}
        {!hideTabs && (
          <nav className={"m-tabs" + (dark ? " dark" : "")} aria-label="App"
            onPointerDown={tabDown} onPointerMove={tabMove} onPointerUp={tabUp} onPointerCancel={tabCancel}
            onClickCapture={(e) => { if (scrub.current.moved) { e.preventDefault(); e.stopPropagation(); scrub.current.moved = false; } }}>
            {TABS.map((t) => (
              <Link key={t.href} href={t.href} draggable={false} className={active(t.href) ? "on" : ""} aria-current={active(t.href) ? "page" : undefined}>
                <span className="m-tab-ico" data-bag-target={t.href === "/app/bag" ? "" : undefined}>
                  <TabIcon name={t.icon} on={active(t.href)} />
                  {t.href === "/app/bag" && count > 0 && <i key={count} className="pop-in">{count}</i>}
                </span>
                <span className={lang === "hi" ? "deva" : ""}>{lang === "hi" ? t.hi : t.en}</span>
              </Link>
            ))}
            <span ref={lens} className="m-tabs-ind" aria-hidden style={{ ["--ti" as string]: Math.max(0, TABS.findIndex((t) => active(t.href))), opacity: TABS.some((t) => active(t.href)) ? 1 : 0 }} />
          </nav>
        )}
        <div className={"m-toast" + (toast ? " on" : "")} role="status" aria-live="polite"><Icon name="check" size={16} stroke={2.2} />{toast}</div>
        {splash && <Splash onDone={() => setSplash(false)} />}
        <div className="m-home-ind" aria-hidden />
      </div>
    </div>
  );
}
