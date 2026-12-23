"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { bySlug, sizeLabel } from "@/lib/catalog";
import { money } from "@/lib/money";
import { sizeFor } from "@/lib/sizing";
import type { Post } from "@/lib/community";
import { flyToBag } from "@/components/motion/fly";
import { burstFrom } from "@/components/motion/petals";
import { Mandala } from "@/components/Ornament";
import { Rail } from "./Rail";

/* ---------- Shop the look: reels ---------- */
export function Reels({ posts }: { posts: Post[] }) {
  return (
    <div className="reels">
      <Rail label="Shop the shringar">
        {posts.map((p) => <div role="listitem" className="rail-item" key={p.id}><Reel post={p} /></div>)}
      </Rail>
    </div>
  );
}

function Reel({ post }: { post: Post }) {
  const s = useStore();
  const card = useRef<HTMLDivElement>(null);
  const p = bySlug(post.products[0]);
  const [liked, setLiked] = useState(false);
  if (!p) return null;
  const fit = s.active ? sizeFor(p, s.active.fit, s.active.heightIn) : null;
  const size = p.fit === "free" ? "Free" : fit ?? (p.sizes.length === 1 ? p.sizes[0] : null);
  const add = (e: React.MouseEvent) => {
    if (!size) return;
    s.add(p.slug, size === "Free" ? undefined : size, p.colors?.[0]?.name);
    burstFrom(e.currentTarget, { count: 14, power: 7 });
    s.notify(`${p.name}${size !== "Free" ? `, ${sizeLabel(p.fit, size)}` : ""}, added to your bag`);
    flyToBag(card.current, p.images[0]);
  };
  return (
    <div className="reel" ref={card}>
      <div className="reel-media">
        <Image src={post.img} alt={post.caption} fill sizes="(max-width: 700px) 70vw, 280px" />
        <span className="reel-bar"><i /></span>
        <span className="reel-by"><b>{post.by[0]}</b>{post.by}<em>· {post.place}</em></span>
        <button className={"reel-like" + (liked ? " on" : "")} aria-pressed={liked} aria-label="Like" onClick={(e) => { setLiked(!liked); if (!liked) burstFrom(e.currentTarget, { count: 10, power: 5, kinds: ["heart", "heart", "rose"] }); }}>
          <Icon name="heart" size={20} fill={liked ? "currentColor" : "none"} /><span>{(post.likes + (liked ? 1 : 0)).toLocaleString("en-IN")}</span>
        </button>
        <p className="reel-cap">{post.caption}</p>
      </div>
      <div className="reel-shop">
        <Link href={`/products/${p.slug}`} className="reel-thumb"><Image src={p.images[0]} alt="" fill sizes="48px" /></Link>
        <Link href={`/products/${p.slug}`} className="reel-name"><b>{p.name}</b><span>{money(p.price, s.currency)}{fit ? ` · fits ${s.active?.name}` : ""}</span></Link>
        {size ? (
          <button className="reel-add" onClick={add} aria-label={`Add ${p.name} to bag`}><Icon name="plus" size={18} /></button>
        ) : (
          <Link className="reel-add" href={`/products/${p.slug}`} aria-label={`Choose a size for ${p.name}`}><Icon name="arrowRight" size={18} /></Link>
        )}
      </div>
    </div>
  );
}

/* ---------- The Seva Circle: a welcome that asks about Thakurji, not about a discount ---------- */
export function SevaPopup() {
  const path = usePathname();
  const s = useStore();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [d, setD] = useState({ day: "", month: "", phone: "" });
  const btn = useRef<HTMLButtonElement>(null);
  const quiet = path.startsWith("/checkout") || path.startsWith("/order");

  useEffect(() => {
    if (quiet) return;
    try { if (localStorage.getItem("r2s2.seva")) return; } catch { return; }
    const t = setTimeout(() => setOpen(true), 22000);
    return () => clearTimeout(t);
  }, [quiet]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const close = () => { setOpen(false); try { localStorage.setItem("r2s2.seva", "1"); } catch { /* */ } };
  const valid = d.day && d.month && /^[+\d][\d\s-]{7,}$/.test(d.phone.trim());
  if (!open) return null;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return (
    <div className="seva" role="dialog" aria-modal="true" aria-label="Join the Seva Circle">
      <button className="seva-scrim" aria-label="Close" onClick={close} />
      <div className="seva-card">
        <div className="seva-img">
          <Image src="/img/lg/shwetambara-thakur-ji-front.webp" alt="" fill sizes="360px" />
          <span className="seva-gift"><Icon name="gift" size={18} /> A gift every year</span>
        </div>
        <div className="seva-body">
          <button className="seva-x" onClick={close} aria-label="Close"><Icon name="close" size={20} /></button>
          <Mandala className="seva-mandala" />
          {done ? (
            <div className="seva-done">
              <span className="seva-tick pop-in"><Icon name="check" size={30} stroke={2.4} /></span>
              <p className="eyebrow">Jai Shri Radhe</p>
              <h3>You are in the Seva Circle</h3>
              <p>On {d.day} {months[Number(d.month) - 1]} we will send {s.active ? s.active.name : "your Thakurji"} a small shringar gift, made by the same karigars.</p>
              <button className="btn btn-dark" onClick={close}>Continue to darshan</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (!valid) return; setDone(true); try { localStorage.setItem("r2s2.seva", "1"); } catch { /* */ } burstFrom(btn.current, { count: 36, power: 11 }); }}>
              <p className="eyebrow">The Seva Circle</p>
              <h3>When did your Thakurji come home?</h3>
              <p className="seva-p">Tell us the day of their ghar aagman. Every year on that day, we send a small shringar gift. No discount codes, no spam.</p>
              <div className="seva-date">
                <label><span>Day</span><select value={d.day} onChange={(e) => setD({ ...d, day: e.target.value })}><option value="">DD</option>{Array.from({ length: 31 }, (_, k) => <option key={k} value={k + 1}>{k + 1}</option>)}</select></label>
                <label><span>Month</span><select value={d.month} onChange={(e) => setD({ ...d, month: e.target.value })}><option value="">MM</option>{months.map((m, k) => <option key={m} value={k + 1}>{m}</option>)}</select></label>
              </div>
              <label className="seva-phone"><span>WhatsApp number</span><input inputMode="tel" placeholder="+91" value={d.phone} onChange={(e) => setD({ ...d, phone: e.target.value })} /></label>
              <button ref={btn} className="btn btn-kumkum btn-block" disabled={!valid}>Join the circle</button>
              <button type="button" className="seva-later" onClick={close}>Maybe later</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- WhatsApp concierge ---------- */
export function Concierge() {
  const path = usePathname();
  const { notify } = useStore();
  const [tip, setTip] = useState(false);
  useEffect(() => {
    try { if (sessionStorage.getItem("r2s2.tip")) return; } catch { return; }
    const a = setTimeout(() => setTip(true), 5000);
    const b = setTimeout(() => { setTip(false); try { sessionStorage.setItem("r2s2.tip", "1"); } catch { /* */ } }, 13000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (path.startsWith("/checkout")) return null;
  return (
    <div className="conc">
      {tip && (
        <div className="conc-tip pop-in" role="status">
          <button onClick={() => setTip(false)} aria-label="Dismiss"><Icon name="close" size={14} /></button>
          <b>Not sure of the size?</b>
          Send a photo of your Thakurji beside a ruler. A sevak replies in about 15 minutes.
        </div>
      )}
      <button className="conc-btn" aria-label="Chat with a sevak on WhatsApp" onClick={() => notify("WhatsApp concierge connects at launch. For now, try the size finder.")}>
        <span className="conc-ring" /><Icon name="chat" size={26} />
      </button>
    </div>
  );
}
