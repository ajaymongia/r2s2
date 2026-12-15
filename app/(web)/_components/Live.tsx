"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { DEITIES, LINES, POSHAK_LINES, PRODUCTS, type LineId, type Product } from "@/lib/catalog";
import { money } from "@/lib/money";
import { ProductCard } from "./ProductCard";

/* ---------- Deity worlds: an accordion of tall panels; the active one opens, the rest compress ---------- */
export function DeityPanels() {
  const [on, setOn] = useState(0);
  return (
    <div className="dp" role="list">
      {DEITIES.map((d, k) => {
        const n = PRODUCTS.filter((p) => p.deities.includes(d.id)).length;
        return (
          <Link key={d.id} role="listitem" href={`/collections/${d.id}`} className={"dp-p" + (k === on ? " on" : "")}
            onMouseEnter={() => setOn(k)} onFocus={() => setOn(k)} data-cursor="Enter">
            <Image src={d.img} alt="" fill sizes="(max-width: 900px) 80vw, 40vw" />
            <span className="dp-n">{String(k + 1).padStart(2, "0")}</span>
            <span className="dp-v">{d.name}</span>
            <span className="dp-body">
              <span className="dp-hi deva">{d.hindi}</span>
              <b>{d.name}</b>
              <span className="dp-note">{d.note}</span>
              <span className="dp-go"><em>{n} {n === 1 ? "piece" : "pieces"}</em> Shop {d.name} <Icon name="arrowRight" size={16} /></span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/* ---------- Poshak: the main shopping grid, filtered by the catalogue's real lines ---------- */
export function PoshakEdit() {
  const [line, setLine] = useState<LineId | "all">("all");
  const pool = useMemo(() => {
    const all = PRODUCTS.filter((p) => p.category === "poshak" || p.category === "matching");
    const by = DEITIES.map((d) => all.filter((p) => p.deities[0] === d.id));
    const out: Product[] = [];
    for (let i = 0; out.length < all.length && i < all.length; i++) by.forEach((g) => g[i] && !out.includes(g[i]) && out.push(g[i]));
    return [...out, ...all.filter((p) => !out.includes(p))];
  }, []);
  const shown = (line === "all" ? pool : pool.filter((p) => p.line === line)).slice(0, 8);
  const count = (l: LineId) => pool.filter((p) => p.line === l).length;
  return (
    <>
      <div className="pe-filters" role="tablist" aria-label="Poshak line">
        <button role="tab" aria-selected={line === "all"} className={line === "all" ? "on" : ""} onClick={() => setLine("all")}>All <sup>{pool.length}</sup></button>
        {POSHAK_LINES.filter((l) => count(l) > 0).map((l) => (
          <button key={l} role="tab" aria-selected={line === l} className={line === l ? "on" : ""} onClick={() => setLine(l)}>
            {LINES[l].name} <span>· {LINES[l].en}</span> <sup>{count(l)}</sup>
          </button>
        ))}
      </div>
      <div className="pe-grid" key={line}>
        {shown.map((p, k) => <div key={p.slug} className="pe-item" style={{ ["--k" as string]: k }}><ProductCard p={p} /></div>)}
      </div>
    </>
  );
}

/* ---------- Shringar explorer: names on the left, the piece itself on the right ---------- */
export function ShringarExplorer() {
  const { currency } = useStore();
  const items = useMemo(() => PRODUCTS.filter((p) => (p.category === "jewellery" || p.category === "mukut" || p.category === "bansuri") && p.occasions.some((o) => o !== "daily")), []);
  const [on, setOn] = useState(0);
  const p: Product = items[on];
  return (
    <div className="sx">
      <ol className="sx-list">
        {items.map((x, k) => (
          <li key={x.slug}>
            <Link href={`/products/${x.slug}`} className={k === on ? "on" : ""} onMouseEnter={() => setOn(k)} onFocus={() => setOn(k)}>
              <span className="sx-n">{String(k + 1).padStart(2, "0")}</span>
              <span className="sx-name">{x.name}</span>
              <span className="sx-price">{money(x.price, currency)}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="sx-stage" aria-live="polite">
        {items.map((x, k) => (
          <div key={x.slug} className={"sx-img" + (k === on ? " on" : "")} aria-hidden={k !== on}>
            <Image src={x.images[0]} alt={k === on ? x.name : ""} fill sizes="(max-width: 900px) 90vw, 44vw" />
          </div>
        ))}
        <div className="sx-card" key={p.slug}>
          <span className="sx-kind">{p.category === "mukut" ? "Mukut" : p.category === "bansuri" ? "Bansuri" : "Jewellery"} · {p.work}</span>
          <b>{p.name}</b>
          <p>{p.tagline}</p>
          <Link href={`/products/${p.slug}`} className="btn btn-kumkum" data-magnetic>View the piece <Icon name="arrowRight" size={18} /></Link>
        </div>
      </div>
      <div className="sx-swipe" role="list">
        {items.map((x) => (
          <Link key={x.slug} role="listitem" href={`/products/${x.slug}`} className="sx-sw">
            <span><Image src={x.images[0]} alt="" fill sizes="70vw" /></span>
            <b>{x.name}</b><em>{money(x.price, currency)}</em>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ---------- Custom cursor + magnetic buttons (fine pointers only; off for reduced motion) ---------- */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState("");
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0;
    let mag: HTMLElement | null = null;
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      if (dot.current) dot.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as HTMLElement;
      const tagged = t.closest<HTMLElement>("[data-cursor]");
      if (t.closest("input, textarea, select")) { setMode("hide"); setLabel(""); }
      else if (tagged) { setMode("label"); setLabel(tagged.dataset.cursor || ""); }
      else if (t.closest(".pc-media")) { setMode("label"); setLabel("View"); }
      else if (t.closest(".cat, .ufest, .duo-card.gift, .reel, .yugal-img")) { setMode("label"); setLabel("Discover"); }
      else if (t.closest(".rh, .rh-util")) { setMode("nav"); setLabel(""); }
      else if (t.closest("a, button, [role=tab], label")) { setMode("hover"); setLabel(""); }
      else { setMode(""); setLabel(""); }
      // magnetic pull on marked buttons
      const m = t.closest<HTMLElement>("[data-magnetic]");
      if (mag && mag !== m) { mag.style.transform = ""; mag = null; }
      if (m) {
        mag = m;
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        m.style.transform = `translate(${(dx * 10).toFixed(1)}px, ${(dy * 8).toFixed(1)}px)`;
      }
    };
    const leave = () => setMode("hide");
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move); document.removeEventListener("mouseleave", leave); document.documentElement.classList.remove("has-cursor"); };
  }, []);
  return <div ref={dot} className={"cur" + (mode ? " cur-" + mode : "")} aria-hidden><span>{label}</span></div>;
}

/* ---------- Scroll-linked word reveal for the brand introduction ---------- */
export function WordLines({ text, em = [] }: { text: string; em?: string[] }) {
  return (
    <>
      {text.split(" ").map((w, k) => {
        const clean = w.replace(/[.,]/g, "");
        return <span key={k}><span className={"wl" + (em.includes(clean) ? " wl-em" : "")}><span style={{ ["--k" as string]: k }}>{w}</span></span>{" "}</span>;
      })}
    </>
  );
}

/* ---------- Tabbed product grid for the home edits (New in and bestsellers, Laddu Gopal ji) ---------- */
type EditKey = "all" | "new" | "best" | LineId | "shringar" | "seva";
const EDIT_TEST: Record<EditKey, (p: Product) => boolean> = {
  all: () => true,
  new: (p) => p.badge === "New",
  best: (p) => p.badge === "Bestseller",
  shringar: (p) => p.category === "jewellery" || p.category === "mukut" || p.category === "bansuri",
  seva: (p) => p.category === "seva",
  designer: (p) => p.line === "designer", luxe: (p) => p.line === "luxe", woollen: (p) => p.line === "woollen", velvet: (p) => p.line === "velvet", summer: (p) => p.line === "summer",
  puja: (p) => p.line === "puja", gifting: (p) => p.line === "gifting",
};
const EDIT_LABEL: Partial<Record<EditKey, string>> = { all: "All", new: "New in", best: "Bestsellers", shringar: "Shringar", seva: "Shayan and seva" };
export function HomeEdit({ edit, tabs, limit = 8 }: { edit: "new-in" | "laddu-gopal"; tabs: EditKey[]; limit?: number }) {
  const [tab, setTab] = useState<EditKey>(tabs[0]);
  const pool = useMemo(() => PRODUCTS.filter((p) => (edit === "new-in" ? p.badge === "New" || p.badge === "Bestseller" : p.deities.includes("laddu-gopal"))), [edit]);
  const count = (k: EditKey) => pool.filter(EDIT_TEST[k]).length;
  const shown = pool.filter(EDIT_TEST[tab]).slice(0, limit);
  return (
    <>
      <div className="pe-filters" role="tablist" aria-label={edit === "new-in" ? "New in and bestsellers" : "Laddu Gopal ji collection"}>
        {tabs.filter((k) => count(k) > 0).map((k) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
            {EDIT_LABEL[k] ?? LINES[k as LineId].name} <sup>{count(k)}</sup>
          </button>
        ))}
      </div>
      <div className="pe-grid" key={tab}>
        {shown.map((p, k) => <div key={p.slug} className="pe-item" style={{ ["--k" as string]: k }}><ProductCard p={p} /></div>)}
      </div>
    </>
  );
}

/* ---------- Dark contrast band: the winter wardrobe ---------- */
export function WinterBand() {
  const items = useMemo(() => {
    const all = PRODUCTS.filter((p) => p.occasions.includes("winter"));
    const by = DEITIES.map((d) => all.filter((p) => p.deities[0] === d.id));
    const out: Product[] = [];
    for (let i = 0; out.length < 4 && i < all.length; i++) by.forEach((g) => g[i] && out.length < 4 && !out.includes(g[i]) && out.push(g[i]));
    return { out, total: all.length };
  }, []);
  return (
    <section className="wb" aria-labelledby="wb-h">
      <div className="wb-in">
        <header className="wb-head" data-reveal>
          <div>
            <p className="wb-eye">Winter · <span className="deva">शीत ऋतु</span></p>
            <h2 id="wb-h">Warm for the cold months</h2>
          </div>
          <div className="wb-side">
            <p>Hand-knitted wool, emerald velvet and razai sets for the cold months, with a mulmul layer so velvet never touches the murti.</p>
            <Link href="/collections/winter" className="wb-cta">Shop the winter wardrobe <span>{items.total}</span> <Icon name="arrowRight" size={18} /></Link>
          </div>
        </header>
        <div className="pe-grid wb-grid">
          {items.out.map((p, k) => <div key={p.slug} className="pe-item" style={{ ["--k" as string]: k }}><ProductCard p={p} /></div>)}
        </div>
      </div>
    </section>
  );
}
