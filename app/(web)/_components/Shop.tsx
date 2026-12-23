"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { PRODUCTS, bySlug, sizeLabel, sizeRow, type Product } from "@/lib/catalog";
import { money } from "@/lib/money";
import { sizeFor } from "@/lib/sizing";
import { flyToBag } from "@/components/motion/fly";
import { burstFrom } from "@/components/motion/petals";
import { ProductCard } from "./ProductCard";

/* ---------- Recently viewed: kept on this device only ---------- */
const RKEY = "r2s2.recent";
export function rememberView(slug: string) {
  try {
    const list: string[] = JSON.parse(localStorage.getItem(RKEY) || "[]");
    localStorage.setItem(RKEY, JSON.stringify([slug, ...list.filter((s) => s !== slug)].slice(0, 10)));
  } catch { /* private mode */ }
}
export function RememberView({ slug }: { slug: string }) {
  useEffect(() => { rememberView(slug); }, [slug]);
  return null;
}
export function RecentlyViewed({ exclude, title = "Recently viewed" }: { exclude?: string; title?: string }) {
  const [items, setItems] = useState<Product[]>([]);
  useEffect(() => {
    try {
      const list: string[] = JSON.parse(localStorage.getItem(RKEY) || "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setItems(list.filter((s) => s !== exclude).map((s) => bySlug(s)).filter(Boolean).slice(0, 4) as Product[]);
    } catch { /* */ }
  }, [exclude]);
  if (!items.length) return null;
  const clear = () => { try { localStorage.removeItem(RKEY); } catch { /* */ } setItems([]); };
  return (
    <section className="sec recent-sec" aria-label={title}>
      <header className="sec-head split">
        <div><p className="eyebrow">On this device</p><h2>{title}</h2></div>
        <button className="link-arrow" onClick={clear}>Clear</button>
      </header>
      <div className="recent-grid">{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>
  );
}

/* ---------- Quick View: a modal with the essentials, built on <dialog> for focus and Escape ---------- */
export function QuickView({ slug, onClose }: { slug: string; onClose: () => void }) {
  const p = bySlug(slug) ?? PRODUCTS[0];
  const { add, notify, setBagOpen, currency, wishlist, toggleWish, active, ready } = useStore();
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const fits = ready && active ? sizeFor(p, active.fit, active.heightIn) : null;
  const [img, setImg] = useState(0);
  const [size, setSize] = useState<string | undefined>(p.sizes.length === 1 ? p.sizes[0] : fits ?? undefined);
  const [color, setColor] = useState(p.colors?.[0]?.name);
  const [err, setErr] = useState(false);
  const saved = wishlist.includes(p.slug);
  const row = size ? sizeRow(p.fit, size) : undefined;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    d.showModal();
    rememberView(p.slug);
    const close = () => onClose();
    d.addEventListener("close", close);
    return () => d.removeEventListener("close", close);
  }, [onClose, p.slug]);

  const shut = () => ref.current?.close();
  const addIt = (e: React.MouseEvent<HTMLButtonElement>, buy = false) => {
    if (!size) { setErr(true); return; }
    add(p.slug, size, color);
    notify(`${p.name}, ${sizeLabel(p.fit, size)}, added to your bag`);
    if (buy) { shut(); router.push("/checkout"); return; }
    burstFrom(e.currentTarget, { count: 22, power: 8 });
    flyToBag(media.current, p.images[img]).then(() => { shut(); setTimeout(() => setBagOpen(true), 160); });
  };

  return (
    <dialog ref={ref} className="qv" aria-label={`Quick view: ${p.name}`} onClick={(e) => { if (e.target === ref.current) shut(); }}>
      <div className="qv-in">
        <div className="qv-media" ref={media}>
          {p.images.map((src, k) => (
            <div key={src} className={"qv-img" + (k === img ? " on" : "")}><Image src={src} alt={k === img ? `${p.name}, shown on a ${p.refIdol}` : ""} fill sizes="(max-width: 800px) 90vw, 46vw" /></div>
          ))}
          {p.images.length > 1 && (
            <div className="qv-dots" role="tablist" aria-label="Photos">
              {p.images.map((src, k) => <button key={src} role="tab" aria-selected={k === img} aria-label={`Photo ${k + 1}`} className={k === img ? "on" : ""} onClick={() => setImg(k)} />)}
            </div>
          )}
        </div>
        <div className="qv-info">
          <button className="qv-close" onClick={shut} aria-label="Close quick view" autoFocus><Icon name="close" /></button>
          {p.badge && <span className="qv-badge">{p.badge}</span>}
          <h2>{p.name}</h2>
          <p className="qv-hi deva">{p.hindi}</p>
          <p className="qv-price">{money(p.price, currency)} <span>{currency === "INR" ? "incl. GST" : "duties paid"}</span></p>
          <p className="qv-tag">{p.tagline}.</p>
          <dl className="qv-dl">
            <div><dt>Fabric</dt><dd>{p.fabric}</dd></div>
            <div><dt>Work</dt><dd>{p.work}</dd></div>
          </dl>
          {p.colors && p.colors.length > 1 && (
            <div className="qv-opt"><span>Colour · <b>{color}</b></span>
              <div className="swatches">{p.colors.map((c) => <button key={c.name} className={c.name === color ? "on" : ""} aria-label={c.name} aria-pressed={c.name === color} onClick={() => setColor(c.name)}><i style={{ background: c.hex }} /></button>)}</div>
            </div>
          )}
          {p.fit !== "free" && (
            <div className={"qv-opt" + (err && !size ? " err" : "")}>
              <span>Idol height{fits && active ? <> · <b>{sizeLabel(p.fit, fits)} fits {active.name}</b></> : null}</span>
              <div className="sizes">{p.sizes.map((s) => <button key={s} className={(s === size ? "on" : "") + (s === fits ? " fits" : "")} aria-pressed={s === size} onClick={() => { setSize(s); setErr(false); }}>{sizeLabel(p.fit, s)}</button>)}</div>
              <small>{row ? `Fits ${row.min}–${row.max}″, base to head` : err ? "Choose a size first" : "Measure base to head, crown excluded"}</small>
            </div>
          )}
          <div className="qv-actions">
            <button className="btn btn-kumkum buy" onClick={(e) => addIt(e)}><Icon name="bag" size={18} /> Add to bag</button>
            <button className="btn btn-line" onClick={(e) => addIt(e, true)}>Buy now</button>
            <button className={"qv-wish" + (saved ? " on" : "")} aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save"} onClick={(e) => { if (!saved) burstFrom(e.currentTarget, { count: 12, power: 6, kinds: ["heart", "heart", "rose"] }); toggleWish(p.slug); }}>
              <Icon name="heart" size={20} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
          <Link href={`/products/${p.slug}`} className="qv-more" onClick={shut}>All details, karigar card and reviews <Icon name="arrowRight" size={16} /></Link>
        </div>
      </div>
    </dialog>
  );
}
