"use client";
import { saveOrder } from "@/lib/orderCache";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { bySlug, priceFor, sizeLabel } from "@/lib/catalog";
import { CURRENCIES, money, shipping } from "@/lib/money";
import { usePin } from "@/lib/usePin";
import { useT } from "../_components/ui";
import { PayGateway, type GatewayMethod } from "./PayGateway";

type Addr = { name: string; phone: string; pin: string; line1: string; area: string; city: string; state: string; kind: "Home" | "Work" | "Other" };
const EMPTY: Addr = { name: "", phone: "", pin: "", line1: "", area: "", city: "", state: "", kind: "Home" };
const KEY = "r2s2.addr.v1";

export default function Checkout() {
  const s = useStore();
  const t = useT();
  const router = useRouter();
  const [step, setStep] = useState<"address" | "summary">("address");
  const [a, setA] = useState<Addr>(EMPTY);
  const [touched, setTouched] = useState(false);
  const [mode, setMode] = useState<"online" | "cod">("online");
  const [gateway, setGateway] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const cur = s.currency;
  const india = cur === "INR";

  useEffect(() => {
    try {
      const book = s.address; // the address picked on Home or in Account comes first
      const saved = book ? ({ ...book } as Addr) : (JSON.parse(localStorage.getItem(KEY) ?? "null") as Addr | null);
      if (saved) { setA({ ...EMPTY, ...saved }); setStep("summary"); }
      else if (s.user) setA((x) => ({ ...x, name: s.user!.name, phone: s.user!.phone }));
    } catch { /* ignore */ }
  // eslint-disable-next-line react-hooks/exhaustive-deps -- fill once the store is ready
  }, [s.ready]);

  /* Guests sign in first; the login screen then asks for an address if none is saved. */
  useEffect(() => { if (s.ready && !s.user && !placing) router.replace("/app/login?next=/app/checkout"); }, [s.ready, s.user, placing, router]);
  useEffect(() => { if (s.ready && !s.cart.length && !placing) router.replace("/app/bag"); }, [s.ready, s.cart.length, placing, router]);

  const lines = s.cart.map((c) => ({ c, p: bySlug(c.slug) })).filter((x): x is { c: typeof x.c; p: NonNullable<typeof x.p> } => !!x.p);
  const hasCustom = lines.some((x) => x.p.madeToOrder);
  const ship = shipping(s.subtotal, cur);
  const codOk = india && !hasCustom;
  const codFee = mode === "cod" ? 49 : 0;
  const total = s.subtotal + ship + codFee;
  const days = Math.max(...lines.map((x) => (india ? (x.p.madeToOrder ? 14 : 4) : x.p.madeToOrder ? 18 : 8)), 4);
  const eta = new Date(Date.now() + days * 86_400_000).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

  const pinq = usePin(a.pin, india);
  const auto = useRef<{ city: string; state: string }>({ city: "", state: "" });
  useEffect(() => {
    if (pinq.status === "found" && pinq.info) setA((x) => ({ ...x, city: !x.city || x.city === auto.current.city ? pinq.info!.city : x.city, state: !x.state || x.state === auto.current.state ? pinq.info!.state : x.state })); auto.current = pinq.info!;
  }, [pinq.status, pinq.info]);
  const pinOk = india ? /^\d{6}$/.test(a.pin) : a.pin.trim().length >= 3;
  const phoneOk = /^\d{10}$/.test(a.phone.replace(/\D/g, "").slice(-10)) && a.phone.replace(/\D/g, "").length >= 10;
  const valid = a.name.trim().length > 1 && phoneOk && pinOk && a.line1.trim() && a.city.trim();
  const bad = (ok: boolean) => (touched && !ok ? " bad" : "");

  const saveAddress = () => {
    setTouched(true);
    if (!valid) return;
    localStorage.setItem(KEY, JSON.stringify(a));
    s.saveAddress({ ...a, id: s.address && s.address.line1 === a.line1 && s.address.pin === a.pin ? s.address.id : undefined });
    setStep("summary");
    document.getElementById("m-screen")?.scrollTo({ top: 0 });
  };

  const place = async (payment: "cod" | GatewayMethod) => {
    setErr(null);
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: s.cart.map((c) => ({ slug: c.slug, size: c.size, color: c.color, qty: c.qty })),
          contact: { name: a.name, phone: a.phone },
          address: { line1: [a.line1, a.area].filter(Boolean).join(", "), city: [a.city, a.state].filter(Boolean).join(", "), pin: a.pin, country: CURRENCIES[cur].country },
          payment, currency: cur, channel: "app",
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
      setPlacing(false);
      setGateway(false);
    }
  };

  return (
    <div className="m-page ck">
      <header className="ck-bar">
        <button className="pd-ico" aria-label="Back" onClick={() => (step === "summary" && !localStorage.getItem(KEY) ? setStep("address") : router.push("/app/bag"))}><Icon name="arrowLeft" size={22} /></button>
        <b>{step === "address" ? t("Delivery address", "डिलीवरी पता") : t("Order summary", "ऑर्डर सारांश")}</b>
      </header>
      <ol className="ck-steps" aria-label="Checkout steps">
        {[t("Address", "पता"), t("Summary", "सारांश"), t("Payment", "भुगतान")].map((l, k) => {
          const at = step === "address" ? 0 : 1;
          return <li key={l} className={k < at ? "done" : k === at ? "now" : ""}><span>{k < at ? <Icon name="check" size={12} stroke={3} /> : k + 1}</span>{l}</li>;
        })}
      </ol>

      {step === "address" ? (
        <>
          <section className="ck-card">
            <h2 className="ck-h"><Icon name="user" size={18} />{t("Contact", "संपर्क")}</h2>
            <label className={"ck-f" + bad(a.name.trim().length > 1)}><span>{t("Full name", "पूरा नाम")}</span><input value={a.name} onChange={(e) => setA({ ...a, name: e.target.value })} autoComplete="name" /></label>
            <label className={"ck-f" + bad(phoneOk)}><span>{t("Mobile number", "मोबाइल नंबर")}</span><div className="ck-pre"><em>{india ? "+91" : "+"}</em><input value={a.phone} onChange={(e) => setA({ ...a, phone: e.target.value })} inputMode="tel" autoComplete="tel-national" /></div><small>{t("For delivery updates and the dispatch video on WhatsApp", "डिलीवरी अपडेट के लिए")}</small></label>
          </section>
          <section className="ck-card">
            <h2 className="ck-h"><Icon name="pin" size={18} />{t("Address", "पता")}</h2>
            <label className={"ck-f ck-pin" + bad(pinOk)}><span>{india ? t("Pincode", "पिनकोड") : t("Postcode", "पोस्टकोड")}</span><input value={a.pin} onChange={(e) => setA({ ...a, pin: india ? e.target.value.replace(/\D/g, "").slice(0, 6) : e.target.value })} inputMode={india ? "numeric" : "text"} autoComplete="postal-code" />
              {pinq.status === "loading" && <i className="ad-pin-st"><span className="ad-spin" />{t("Finding…", "खोज रहे…")}</i>}
              {pinq.status === "found" && <i className="ad-pin-st ok"><Icon name="check" size={14} stroke={2.4} />{pinq.info!.city}, {pinq.info!.state}</i>}
              {pinq.status === "missing" && <em className="ad-hint">{t("We couldn’t find this PIN. Please type the city and state.", "यह पिन नहीं मिला।")}</em>}
            </label>
            <label className={"ck-f" + bad(!!a.line1.trim())}><span>{t("House no., building, street", "मकान, इमारत, गली")}</span><input value={a.line1} onChange={(e) => setA({ ...a, line1: e.target.value })} autoComplete="address-line1" /></label>
            <label className="ck-f"><span>{t("Area, landmark (optional)", "इलाका, लैंडमार्क")}</span><input value={a.area} onChange={(e) => setA({ ...a, area: e.target.value })} autoComplete="address-line2" /></label>
            <div className="ck-2">
              <label className={"ck-f" + bad(!!a.city.trim())}><span>{t("City", "शहर")}</span><input value={a.city} onChange={(e) => setA({ ...a, city: e.target.value })} autoComplete="address-level2" /></label>
              <label className="ck-f"><span>{t("State", "राज्य")}</span><input value={a.state} onChange={(e) => setA({ ...a, state: e.target.value })} autoComplete="address-level1" /></label>
            </div>
            <p className="ck-sub">{t("Save as", "इस रूप में")}</p>
            <div className="ck-kind">
              {(["Home", "Work", "Other"] as const).map((k) => <button key={k} className={a.kind === k ? "on" : ""} onClick={() => setA({ ...a, kind: k })}><Icon name={k === "Home" ? "home" : k === "Work" ? "box" : "pin"} size={15} />{k}</button>)}
            </div>
          </section>
          {touched && !valid && <p className="ck-err" role="alert">{t("Please fill the highlighted fields.", "लाल फ़ील्ड भरें।")}</p>}
          <div className="m-buybar ck-buy">
            <button className="pd-btn solid" onClick={saveAddress}>{t("Save and continue", "सहेजें और आगे बढ़ें")}</button>
          </div>
        </>
      ) : (
        <>
          <section className="ck-card">
            <div className="ck-addr">
              <div>
                <span className="ck-to">{t("Deliver to", "डिलीवरी")}: <b>{a.name}</b><em>{a.kind}</em></span>
                <p>{[a.line1, a.area, a.city, a.state].filter(Boolean).join(", ")} – {a.pin}</p>
                <span className="ck-ph">{india ? "+91 " : ""}{a.phone}</span>
              </div>
              <button className="ck-change" onClick={() => { localStorage.removeItem(KEY); setStep("address"); }}>{t("Change", "बदलें")}</button>
            </div>
          </section>

          <section className="ck-card">
            <h2 className="ck-h"><Icon name="truck" size={18} />{t(`Delivery by ${eta}`, `${eta} तक डिलीवरी`)}</h2>
            <ul className="ck-items">
              {lines.map(({ c, p }) => (
                <li key={c.key ?? c.slug}>
                  <span className="ck-img"><Image src={p.images[0]} alt="" fill sizes="64px" /></span>
                  <span className="ck-it"><b>{p.name}</b><em>{[c.size ? sizeLabel(p.fit, c.size) : null, c.color, `Qty ${c.qty}`].filter(Boolean).join(" · ")}</em>{p.madeToOrder && <small>{t("Made to order", "ऑर्डर पर")}</small>}</span>
                  <b className="ck-pr">{money(priceFor(p, c.size) * c.qty, cur)}</b>
                </li>
              ))}
            </ul>
          </section>

          <section className="ck-card">
            <h2 className="ck-h"><Icon name="lock" size={18} />{t("How would you like to pay?", "भुगतान कैसे करेंगे?")}</h2>
            <div className="ck-modes" role="radiogroup">
              <button role="radio" aria-checked={mode === "online"} className={"ck-mode" + (mode === "online" ? " on" : "")} onClick={() => setMode("online")}>
                <i /><span><b>{t("Pay online", "ऑनलाइन भुगतान")}</b><em>{t("UPI, cards and netbanking", "UPI, कार्ड, नेटबैंकिंग")}</em></span><span className="ck-badge">{t("Ships first", "पहले भेजा जाएगा")}</span>
              </button>
              <button role="radio" aria-checked={mode === "cod"} disabled={!codOk} className={"ck-mode" + (mode === "cod" ? " on" : "")} onClick={() => setMode("cod")}>
                <i /><span><b>{t("Pay on delivery", "डिलीवरी पर भुगतान")}</b><em>{!india ? t("India only", "केवल भारत") : hasCustom ? t("Not for made-to-order pieces", "ऑर्डर पर बनी चीज़ों के लिए नहीं") : t(`Cash or UPI at the door · ${money(49, cur)} fee`, "₹49 शुल्क")}</em></span>
              </button>
            </div>
          </section>

          <section className="ck-card ck-price">
            <h2 className="ck-h">{t("Price details", "मूल्य विवरण")}</h2>
            <div className="ck-row"><span>{t(`Price (${s.count} ${s.count === 1 ? "piece" : "pieces"})`, `कीमत (${s.count})`)}</span><b>{money(s.subtotal, cur)}</b></div>
            <div className="ck-row"><span>{india ? t("Delivery", "डिलीवरी") : t("Express, duties paid", "एक्सप्रेस")}</span>{ship ? <b>{money(ship, cur)}</b> : <b className="free">{t("Free", "मुफ़्त")}</b>}</div>
            {codFee > 0 && <div className="ck-row"><span>{t("Pay on delivery fee", "COD शुल्क")}</span><b>{money(codFee, cur)}</b></div>}
            <div className="ck-row tot"><span>{t("Total amount", "कुल राशि")}</span><b>{money(total, cur)}</b></div>
            {!ship && <p className="ck-save"><Icon name="check" size={14} stroke={2.6} />{t("Free delivery applied to this order", "मुफ़्त डिलीवरी लागू")}</p>}
          </section>
          <p className="m-fine center"><Icon name="shield" size={14} /> {t("Fit Promise and free exchange on every size", "हर नाप पर मुफ़्त बदलाव")}</p>
          {err && <p className="ck-err" role="alert">{err}</p>}

          <div className="m-buybar ck-buy">
            <div className="m-buybar-price"><b>{money(total, cur)}</b><span>{t("Final price", "अंतिम कीमत")}</span></div>
            {mode === "cod"
              ? <button className="pd-btn solid buy" disabled={placing} onClick={() => place("cod")}>{placing ? t("Placing…", "हो रहा है…") : t("Place order", "ऑर्डर करें")}</button>
              : <button className="pd-btn solid buy" onClick={() => setGateway(true)}><Icon name="lock" size={16} />{t(`Pay ${money(total, cur)}`, `${money(total, cur)} भुगतान`)}</button>}
          </div>
        </>
      )}

      {gateway && (
        <PayGateway amount={money(total, cur)} phone={`${india ? "+91 " : ""}${a.phone}`} india={india}
          onClose={() => setGateway(false)} onPaid={(m) => place(m)} />
      )}

      {step === "address" && <p className="ck-back"><Link href="/app/bag">{t("Back to bag", "बैग पर वापस")}</Link></p>}
    </div>
  );
}
