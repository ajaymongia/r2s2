"use client";
import { saveOrder } from "@/lib/orderCache";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { PRODUCTS, bySlug, sizeLabel } from "@/lib/catalog";
import { CURRENCIES, convert, money, shipping } from "@/lib/money";
import { MCard, Qty, Sheet, fitsThakurji, useT } from "../_components/ui";

const UPI_APPS = [
  { id: "gpay", label: "GPay", tone: "#1A73E8" },
  { id: "phonepe", label: "PhonePe", tone: "#5F259F" },
  { id: "paytm", label: "Paytm", tone: "#00B9F1" },
  { id: "bhim", label: "BHIM", tone: "#E8710A" },
  { id: "upi-id", label: "UPI ID", tone: "#1E1410" },
];
type Pay = "upi" | "card" | "cod";

export default function Bag() {
  const s = useStore();
  const t = useT();
  const router = useRouter();
  const [co, setCo] = useState(false);
  const [pay, setPay] = useState<Pay>("upi");
  const [app, setApp] = useState("gpay");
  const [f, setF] = useState({ name: "", phone: "", line1: "", city: "", pin: "" });
  const [stage, setStage] = useState<null | "approve" | "placing">(null);
  const [err, setErr] = useState<string | null>(null);

  const cur = s.currency;
  const india = cur === "INR";
  const hasCustom = s.cart.some((c) => bySlug(c.slug)?.madeToOrder);
  const ship = shipping(s.subtotal, cur);
  const cod = pay === "cod" ? 49 : 0;
  const total = s.subtotal + ship + cod;
  const freeAt = CURRENCIES[cur].freeShip;
  const local = convert(s.subtotal, cur);
  const short = Math.max(0, freeAt - local);
  const ready = f.name.trim() && /^[+\d][\d\s-]{6,}$/.test(f.phone) && f.line1.trim() && f.city.trim();

  const place = async () => {
    setErr(null);
    if (pay === "upi") { setStage("approve"); await new Promise((r) => setTimeout(r, 2000)); }
    setStage("placing");
    try {
      const res = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: s.cart.map((c) => ({ slug: c.slug, size: c.size, color: c.color, qty: c.qty })),
          contact: { name: f.name, phone: f.phone }, address: { line1: f.line1, city: f.city, pin: f.pin, country: CURRENCIES[cur].country },
          payment: pay, currency: cur, channel: "app",
        }),
      });
      const o = await res.json();
      if (!res.ok) throw new Error(o.error);
      saveOrder(o);
      s.addOrder({ id: o.id, total: o.total, currency: cur, date: o.createdAt, slugs: s.cart.map((c) => c.slug) });
      s.clearCart();
      router.push(`/app/order/${o.id}`);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong");
      setStage(null);
    }
  };

  if (!s.cart.length && !stage) {
    const picks = (s.active ? PRODUCTS.filter((p) => fitsThakurji(p, s.active)) : PRODUCTS).slice(0, 4);
    return (
      <div className="m-page">
        <header className="m-plain-head"><h1>{t("Bag", "बैग")}</h1></header>
        <div className="m-bag-empty">
          <span className="m-bag-empty-ico"><Icon name="bag" size={30} /></span>
          <b>{t("Nothing in the bag yet", "बैग खाली है")}</b>
          <p>{s.active ? t(`Here are a few things that fit ${s.active.name}.`, `${s.active.name} के नाप की कुछ चीज़ें।`) : t("Start with the winter wardrobe.", "सर्दियों की पोशाक से शुरू करें।")}</p>
        </div>
        <div className="m-grid">{picks.map((p) => <MCard key={p.slug} p={p} />)}</div>
      </div>
    );
  }

  return (
    <div className="m-page has-bar">
      <header className="m-plain-head"><h1>{t("Bag", "बैग")}</h1><span className="m-head-note">{s.count} {t(s.count === 1 ? "piece" : "pieces", "चीज़ें")}</span></header>

      <div className={"m-ship" + (short === 0 ? " done" : "")}>
        <Icon name={short === 0 ? "check" : "truck"} size={18} stroke={short === 0 ? 2.2 : 1.6} />
        <span>{short === 0 ? t(india ? "Free delivery unlocked" : "Free express shipping unlocked", "मुफ़्त डिलीवरी") : t(`Add ${money(Math.ceil(short / CURRENCIES[cur].perInr / (india ? 1 : 1.14)), cur)} for free delivery`, `मुफ़्त डिलीवरी के लिए और जोड़ें`)}</span>
        <i style={{ ["--p" as string]: `${Math.min(100, (local / freeAt) * 100)}%` }} />
      </div>

      <ul className="m-bag">
        {s.cart.map((c) => {
          const p = bySlug(c.slug);
          if (!p) return null;
          const fit = s.active && p.fit !== "free" ? fitsThakurji(p, s.active) : null;
          const warn = s.active && p.fit !== "free" && p.deities.includes(s.active.deity) && c.size && fit !== c.size;
          return (
            <li key={c.key} className="m-bag-item">
              <Link href={`/app/p/${p.slug}`} className="m-bag-img"><Image src={p.images[0]} alt="" fill sizes="96px" /></Link>
              <div className="m-bag-info">
                <b>{p.name}</b>
                <span>{[c.size ? sizeLabel(p.fit, c.size) : null, c.color].filter(Boolean).join(" · ")}</span>
                {warn ? <em className="warn"><Icon name="ruler" size={12} /> {t(`${s.active!.name} needs ${fit ? sizeLabel(p.fit, fit) : "a custom size"}`, "नाप जाँचें")}</em> : fit && c.size === fit ? <em className="ok"><Icon name="check" size={12} stroke={2.4} /> {t(`Fits ${s.active!.name}`, "सही नाप")}</em> : null}
                <div className="m-bag-row">
                  <Qty value={c.qty} onChange={(v) => (v < 1 ? s.remove(c.key) : s.setQty(c.key, v))} />
                  <b>{money(p.price * c.qty, cur)}</b>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="m-group sum">
        <div className="m-sum"><span>{t("Subtotal", "उप-योग")}</span><b>{money(s.subtotal, cur)}</b></div>
        <div className="m-sum"><span>{india ? t("Delivery", "डिलीवरी") : t("Express, duties paid", "एक्सप्रेस, शुल्क सहित")}</span><b>{ship ? money(ship, cur) : t("Free", "मुफ़्त")}</b></div>
        <div className="m-sum tot"><span>{t("Total", "कुल")}</span><b>{money(s.subtotal + ship, cur)}</b></div>
      </div>
      <p className="m-fine center"><Icon name="refresh" size={14} /> {t("Fit Promise: if it doesn’t fit, we exchange it free.", "नाप सही न हो तो मुफ़्त बदलाव।")}</p>

      <div className="m-buybar">
        <div className="m-buybar-price"><b>{money(s.subtotal + ship, cur)}</b><span>{t("incl. delivery", "डिलीवरी सहित")}</span></div>
        <button className="m-btn primary grow" onClick={() => setCo(true)}><Icon name="lock" size={16} /> {t("Checkout", "चेकआउट")}</button>
      </div>

      <Sheet open={co} onClose={() => !stage && setCo(false)} title={t("Checkout", "चेकआउट")} tall>
        <p className="m-label">{t("Deliver to", "पता")} · {CURRENCIES[cur].country}</p>
        <div className="m-form">
          <input placeholder={t("Full name", "पूरा नाम")} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" />
          <input placeholder={t("Mobile, for WhatsApp updates", "मोबाइल नंबर")} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} inputMode="tel" autoComplete="tel" />
          <input placeholder={t("House, street, area", "मकान, गली, इलाका")} value={f.line1} onChange={(e) => setF({ ...f, line1: e.target.value })} autoComplete="street-address" />
          <div className="m-form-2">
            <input placeholder={t("City", "शहर")} value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} autoComplete="address-level2" />
            <input placeholder={india ? "Pincode" : "Postcode"} value={f.pin} onChange={(e) => setF({ ...f, pin: e.target.value })} inputMode={india ? "numeric" : "text"} autoComplete="postal-code" />
          </div>
        </div>

        <p className="m-label">{t("Pay with", "भुगतान")}</p>
        <div className="m-pay">
          <button className={"m-pay-opt" + (pay === "upi" ? " on" : "")} onClick={() => setPay("upi")}>
            <Icon name="upi" size={22} /><span><b>UPI</b><em>{t("Approve in your app. Fastest.", "ऐप में स्वीकृत करें")}</em></span><i />
          </button>
          {pay === "upi" && (
            <div className="m-upi" role="radiogroup" aria-label="UPI app">
              {UPI_APPS.map((u) => (
                <button key={u.id} role="radio" aria-checked={app === u.id} className={app === u.id ? "on" : ""} onClick={() => setApp(u.id)} style={{ ["--tone" as string]: u.tone }}>
                  <span className="m-upi-badge">{u.label.slice(0, 2)}</span>{u.label}
                </button>
              ))}
            </div>
          )}
          <button className={"m-pay-opt" + (pay === "card" ? " on" : "")} onClick={() => setPay("card")}>
            <Icon name="card" size={22} /><span><b>{t("Card", "कार्ड")}</b><em>{india ? "Visa, Mastercard, RuPay" : t(`Charged in ${cur}`, `${cur} में`)}</em></span><i />
          </button>
          <button className={"m-pay-opt" + (pay === "cod" ? " on" : "")} onClick={() => setPay("cod")} disabled={!india || hasCustom}>
            <Icon name="cash" size={22} /><span><b>{t("Pay on delivery", "डिलीवरी पर भुगतान")}</b><em>{!india ? t("India only", "केवल भारत") : hasCustom ? t("Not for made-to-order pieces", "ऑर्डर पर बनी चीज़ों के लिए नहीं") : t("₹49 handling · prepaid ships first", "₹49 शुल्क")}</em></span><i />
          </button>
        </div>
        {err && <p className="m-err" role="alert">{err}</p>}
        <div className="m-co-total"><span>{t("To pay", "कुल भुगतान")}</span><b>{money(total, cur)}</b></div>
        <SlideToPay disabled={!ready || !!stage} label={!ready ? t("Add name, phone and address", "नाम, फ़ोन और पता जोड़ें") : pay === "cod" ? t("Slide to place order", "ऑर्डर के लिए खिसकाएँ") : t(`Slide to pay ${money(total, cur)}`, `${money(total, cur)} भुगतान के लिए खिसकाएँ`)} onDone={place} />
        <p className="m-fine center">{t("Prototype: no real payment is taken.", "प्रोटोटाइप: कोई असली भुगतान नहीं।")}</p>
      </Sheet>

      {stage && (
        <div className="m-overlay" role="dialog" aria-label="Payment">
          <div className="m-overlay-card">
            <span className="m-spin" />
            <b>{stage === "approve" ? t(`Approve in ${UPI_APPS.find((u) => u.id === app)?.label}`, "ऐप में स्वीकृत करें") : t("Placing your order", "ऑर्डर हो रहा है")}</b>
            <p>{stage === "approve" ? t(`${money(total, cur)} to R2S2. Keep this screen open.`, "यह स्क्रीन खुली रखें।") : t("Telling the karigar…", "कारीगर को बता रहे हैं…")}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function SlideToPay({ label, onDone, disabled }: { label: string; onDone: () => void; disabled?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const [x, setX] = useState(0);
  const max = () => (track.current ? track.current.clientWidth - 60 : 240);
  const down = (e: React.PointerEvent) => { if (disabled) return; startX.current = e.clientX - x; (e.target as HTMLElement).setPointerCapture(e.pointerId); };
  const move = (e: React.PointerEvent) => { if (startX.current === null) return; setX(Math.max(0, Math.min(max(), e.clientX - startX.current))); };
  const up = () => {
    if (startX.current === null) return;
    startX.current = null;
    if (x > max() * 0.86) { setX(max()); onDone(); setTimeout(() => setX(0), 600); } else setX(0);
  };
  return (
    <div className={"m-slide" + (disabled ? " off" : "")} ref={track} style={{ ["--x" as string]: `${x}px` }}>
      <span className="m-slide-fill" />
      <span className="m-slide-label">{label}</span>
      <button className="m-slide-knob" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onKeyDown={(e) => { if (!disabled && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onDone(); } }}
        disabled={disabled} aria-label={label} style={startX.current === null ? { transition: "transform .3s cubic-bezier(.2,.8,.2,1)" } : undefined}>
        <Icon name="arrowRight" size={22} />
      </button>
    </div>
  );
}
