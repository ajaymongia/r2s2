"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { fitRange, sizeLabel, type Product } from "@/lib/catalog";
import { money } from "@/lib/money";
import { sizeFor } from "@/lib/sizing";
import { flyToBag } from "@/components/motion/fly";
import { burstFrom } from "@/components/motion/petals";

const QuickView = dynamic(() => import("./Shop").then((m) => m.QuickView), { ssr: false });

export function ProductCard({ p, priority }: { p: Product; priority?: boolean }) {
  const { currency, wishlist, toggleWish, add, setBagOpen, notify, active, ready } = useStore();
  const [quick, setQuick] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const [qv, setQv] = useState(false);
  const media = useRef<HTMLDivElement>(null);
  const saved = wishlist.includes(p.slug);
  const fits = ready && active ? sizeFor(p, active.fit, active.heightIn) : null;
  const shown = p.sizes.slice(0, 5);

  const quickAdd = (size: string, from?: Element | null) => {
    add(p.slug, size, p.colors?.[0]?.name);
    setQuick(false);
    setAdded(size);
    burstFrom(from ?? media.current, { count: 16, power: 7, kinds: ["marigold", "rose", "gold"] });
    notify(`${p.name}, ${sizeLabel(p.fit, size)}, added to your bag`);
    flyToBag(media.current, p.images[0]).then(() => setTimeout(() => setBagOpen(true), 180));
    setTimeout(() => setAdded(null), 2200);
  };
  const wish = (e: React.MouseEvent) => {
    toggleWish(p.slug);
    if (!saved) burstFrom(e.currentTarget, { count: 12, power: 6, spread: 1.4, kinds: ["heart", "heart", "rose"] });
    notify(saved ? "Removed from saved" : "Saved for later");
  };

  return (
    <article className={"pc" + (added ? " pc-added" : "")} onMouseLeave={() => setQuick(false)}>
      <div className="pc-media" ref={media}>
        <Link href={`/products/${p.slug}`} aria-label={p.name} className="pc-link">
          <Image src={p.images[0]} alt={`${p.name}, shown on a ${p.refIdol}`} fill sizes="(max-width: 700px) 50vw, (max-width: 1200px) 33vw, 25vw" priority={priority} className="pc-img" />
          {p.images[1] && <Image src={p.images[1]} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" className="pc-img pc-alt" />}
        </Link>
        {p.badge && <span className={"pc-badge" + (p.badge === "Made to order" ? " mto" : p.badge === "Festival edit" ? " is-fest" : "")}>{p.badge}</span>}
        <button className={"pc-wish" + (saved ? " on" : "")} aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save"} onClick={wish}>
          <Icon name="heart" size={18} fill={saved ? "currentColor" : "none"} />
        </button>
        <button className="pc-qv" onClick={() => setQv(true)} aria-label={`Quick view: ${p.name}`}><Icon name="search" size={15} /> Quick view</button>
        {added && <span className="pc-added-flag pop-in"><Icon name="check" size={14} stroke={2.4} /> Added {sizeLabel(p.fit, added)}</span>}
        <div className={"pc-quick" + (quick ? " open" : "")}>
          {!quick ? (
            <button className="pc-quick-btn" onClick={(e) => (p.sizes.length === 1 ? quickAdd(p.sizes[0], e.currentTarget) : fits ? quickAdd(fits, e.currentTarget) : setQuick(true))}>
              <Icon name="bag" size={16} />
              {fits && p.sizes.length > 1 ? <>Add size {sizeLabel(p.fit, fits)} <span>· fits {active?.name}</span></> : "Quick add"}
            </button>
          ) : (
            <div className="pc-sizes">
              <span>Choose idol size</span>
              {p.sizes.map((s) => <button key={s} onClick={(e) => quickAdd(s, e.currentTarget)}>{sizeLabel(p.fit, s)}</button>)}
            </div>
          )}
        </div>
      </div>
      <div className="pc-info">
        <div className="pc-top">
          <Link href={`/products/${p.slug}`} className="pc-name">{p.name}</Link>
          <span className="pc-rate" aria-label={`Rated ${p.rating} from ${p.reviews} reviews`}><Icon name="star" size={12} fill="currentColor" />{p.rating}</span>
        </div>
        <p className="pc-hindi deva">{p.hindi}</p>
        <p className="pc-price">{money(p.price, currency)}{currency === "INR" && p.price >= 1000 && <span className="pc-emi">or {money(Math.ceil(p.price / 3), "INR")}/mo <em>0% EMI</em></span>}</p>
        {p.fit !== "free" ? (
          <div className="pc-chips" aria-label="Sizes, tap to add">
            {shown.map((s) => (
              <button key={s} className={(fits === s ? "fit" : "") + (added === s ? " on" : "")} onClick={(e) => quickAdd(s, e.currentTarget)} title={`Add ${sizeLabel(p.fit, s)}`}>{sizeLabel(p.fit, s)}</button>
            ))}
            {p.sizes.length > shown.length && <Link href={`/products/${p.slug}`} className="more">+{p.sizes.length - shown.length}</Link>}
          </div>
        ) : (
          <p className="pc-meta">{fitRange(p)}</p>
        )}
        {fits && <p className="pc-meta"><span className="pc-fit"><Icon name="check" size={14} stroke={2} /> Size {sizeLabel(p.fit, fits)} fits {active?.name}</span></p>}
        {p.colors && p.colors.length > 1 && (
          <div className="pc-colors" aria-label={`${p.colors.length} colours`}>
            {p.colors.map((c) => <i key={c.name} title={c.name} style={{ background: c.hex }} />)}
          </div>
        )}
      </div>
      {qv && <QuickView slug={p.slug} onClose={() => setQv(false)} />}
    </article>
  );
}
