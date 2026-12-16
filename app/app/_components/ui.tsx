"use client";
import { burstFrom } from "@/components/motion/petals";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useStore, type Thakurji } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { DEITIES, type DeityId, type Product } from "@/lib/catalog";
import { findSize, sizeFor } from "@/lib/sizing";
import { money } from "@/lib/money";

/* ---------- language ---------- */
export function useT() {
  const { lang } = useStore();
  return (en: string, hi: string) => (lang === "hi" ? hi : en);
}

/* ---------- fit helpers ---------- */
export const fitsThakurji = (p: Product, t: Thakurji | null | undefined) => {
  if (!t) return null;
  if (!p.deities.includes(t.deity) && p.fit !== "free") return null;
  return sizeFor(p, t.fit, t.heightIn);
};
export const formOf = (d: DeityId): Thakurji["fit"] => {
  const f = DEITIES.find((x) => x.id === d)?.fit;
  return f === "standing" || f === "devi" ? f : "seated";
};

/* ---------- bottom sheet ---------- */
export function Sheet({ open, onClose, title, children, tall, dark }: {
  open: boolean; onClose: () => void; title?: string; children: React.ReactNode; tall?: boolean; dark?: boolean;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const [dy, setDy] = useState(0);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);

  const down = (e: React.PointerEvent) => { start.current = e.clientY; (e.target as HTMLElement).setPointerCapture(e.pointerId); };
  const move = (e: React.PointerEvent) => { if (start.current !== null) setDy(Math.max(0, e.clientY - start.current)); };
  const up = () => { if (dy > 90) onClose(); start.current = null; setDy(0); };

  return (
    <div className={"m-sheet" + (open ? " open" : "") + (dark ? " dark" : "")} inert={!open}>
      <button className="m-sheet-scrim" aria-label="Close" onClick={onClose} />
      <div ref={panel} className={"m-sheet-panel" + (tall ? " tall" : "")} role="dialog" aria-modal="true" aria-label={title}
        style={dy ? { transform: `translateY(${dy}px)`, transition: "none" } : undefined}>
        <div className="m-grab" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}><span /></div>
        {title && <div className="m-sheet-head"><b>{title}</b><button onClick={onClose} aria-label="Close" className="m-icon-btn sm"><Icon name="close" size={18} /></button></div>}
        <div className="m-sheet-body">{children}</div>
      </div>
    </div>
  );
}

/* ---------- product card ---------- */
export function MCard({ p, w }: { p: Product; w?: number }) {
  const s = useStore();
  const t = useT();
  const fit = fitsThakurji(p, s.active);
  const wished = s.wishlist.includes(p.slug);
  return (
    <div className="m-card" style={w ? { width: w } : undefined}>
      <Link href={`/app/p/${p.slug}`} className="m-card-img">
        <Image src={p.images[0]} alt={p.name} fill sizes="(max-width: 600px) 50vw, 190px" />
        {p.badge && <span className="m-card-badge">{p.badge}</span>}
      </Link>
      <button className={"m-card-wish" + (wished ? " on" : "")} onClick={(e) => { s.toggleWish(p.slug); if (!wished) { s.notify(t("Saved for later", "बाद के लिए सहेजा")); burstFrom(e.currentTarget, { host: device(), count: 12, power: 5, spread: 1.4, kinds: ["heart", "heart", "rose"] }); } }} aria-label={wished ? "Remove from saved" : "Save"}>
        <Icon name="heart" size={17} fill={wished ? "currentColor" : "none"} />
      </button>
      <Link href={`/app/p/${p.slug}`} className="m-card-body">
        <b>{p.name}</b>
        <span className="m-card-meta"><span className="m-card-rate">{p.rating.toFixed(1)}<Icon name="star" size={10} fill="currentColor" stroke={0} /></span><span className="m-card-rev">({p.reviews})</span></span>
        <span className="m-card-price">{money(p.price, s.currency)}</span>
        {s.active && fit && <span className="m-fit"><Icon name="check" size={12} stroke={2.4} />{t(`Fits ${s.active.name}`, `${s.active.name} के नाप का`)}</span>}
      </Link>
    </div>
  );
}

/* ---------- avatar ---------- */
export function Avatar({ deity, size = 36, ring }: { deity: DeityId; size?: number; ring?: boolean }) {
  const d = DEITIES.find((x) => x.id === deity)!;
  return (
    <span className={"m-avatar" + (ring ? " ring" : "")} style={{ width: size, height: size }}>
      <Image src={d.img} alt="" fill sizes={`${size * 2}px`} />
    </span>
  );
}

/* ---------- height control ---------- */
export function HeightDial({ fit, value, onChange, dark }: { fit: Thakurji["fit"]; value: number; onChange: (v: number) => void; dark?: boolean }) {
  const r = findSize(fit, value);
  const max = fit === "seated" ? 14 : 26;
  const set = (v: number) => onChange(Math.min(max, Math.max(1.5, Math.round(v * 4) / 4)));
  return (
    <div className={"m-dial" + (dark ? " dark" : "")}>
      <div className="m-dial-row">
        <button onClick={() => set(value - 0.25)} aria-label="Shorter" className="m-dial-btn"><Icon name="minus" size={20} /></button>
        <div className="m-dial-val" aria-live="polite">
          <b>{value.toFixed(value % 1 ? 2 : 1).replace(/0$/, "")}<i>″</i></b>
          <span>{(value * 2.54).toFixed(1)} cm · base to head</span>
        </div>
        <button onClick={() => set(value + 0.25)} aria-label="Taller" className="m-dial-btn"><Icon name="plus" size={20} /></button>
      </div>
      <input type="range" min={1.5} max={max} step={0.25} value={value} onChange={(e) => set(Number(e.target.value))} aria-label="Idol height in inches" className="m-range" style={{ ["--p" as string]: `${((value - 1.5) / (max - 1.5)) * 100}%` }} />
      <div className={"m-dial-res" + (r.row ? "" : " none")}>
        {r.row ? <><b>Size {r.row.size}</b><span>{r.between ? `Between sizes: ${r.row.size} or ${r.next?.size}` : `Fits ${r.row.min}–${r.row.max}″${r.row.market ? ` · market ${r.row.market}` : ""}`}</span></> : <span>{r.advice}</span>}
      </div>
    </div>
  );
}

/* ---------- add / edit Thakurji ---------- */
export function ThakurjiForm({ onDone, dark, initial }: { onDone: (t: Thakurji) => void; dark?: boolean; initial?: Thakurji }) {
  const s = useStore();
  const t = useT();
  const [deity, setDeity] = useState<DeityId>(initial?.deity ?? "laddu-gopal");
  const [name, setName] = useState(initial?.name ?? "");
  const [h, setH] = useState(initial?.heightIn ?? 4);
  const fit = formOf(deity);
  const save = () => onDone(s.saveThakurji({ id: initial?.id, deity, name: name.trim() || (DEITIES.find((d) => d.id === deity)?.name ?? ""), fit, heightIn: h }));
  return (
    <div className={"m-tform" + (dark ? " dark" : "")}>
      <p className="m-label">{t("Who do you serve?", "आप किनकी सेवा करते हैं?")}</p>
      <div className="m-deity-pick">
        {DEITIES.filter((d) => d.fit !== "free").map((d) => (
          <button key={d.id} className={deity === d.id ? "on" : ""} onClick={() => { setDeity(d.id); if (formOf(d.id) !== fit) setH(formOf(d.id) === "seated" ? 4 : 12); }}>
            <Avatar deity={d.id} size={56} />
            <span>{d.name}</span>
          </button>
        ))}
      </div>
      <label className="m-input">
        <span>{t("What do you call them?", "आप उन्हें क्या कहते हैं?")}</span>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Kanha, Lalla, Thakurji…" />
      </label>
      <p className="m-label">{t("Height, base to head. Leave the crown out.", "ऊँचाई: आधार से सिर तक, मुकुट छोड़कर")}</p>
      <HeightDial fit={fit} value={h} onChange={setH} dark={dark} />
      <button className="m-btn primary block" onClick={save}>{initial ? t("Save", "सहेजें") : t("Save my Thakurji", "मेरे ठाकुर जी सहेजें")}</button>
    </div>
  );
}

/* ---------- qty stepper ---------- */
export function Qty({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <span className="m-qty">
      <button onClick={() => onChange(value - 1)} aria-label="One less"><Icon name={value === 1 ? "close" : "minus"} size={14} /></button>
      <b>{value}</b>
      <button onClick={() => onChange(value + 1)} aria-label="One more" disabled={value >= 9}><Icon name="plus" size={14} /></button>
    </span>
  );
}

/** The phone frame, so petals stay inside it. */
export const device = () => (typeof document === "undefined" ? null : document.querySelector<HTMLElement>(".m-device"));
