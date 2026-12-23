"use client";
import { saveOrder } from "@/lib/orderCache";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";
import { bySlug, priceFor, sizeLabel } from "@/lib/catalog";
import { CURRENCIES, money, shipping } from "@/lib/money";
import { fmtPhone } from "@/lib/address";
import { AddressBook } from "../_components/AccountKit";

type Pay = "upi" | "card" | "emi" | "netbanking" | "cod";

export default function Checkout() {
  const s = useStore();
  const router = useRouter();
  const [gift, setGift] = useState(false);
  const [note, setNote] = useState("");
  const [hide, setHide] = useState(true);
  const [pay, setPay] = useState<Pay>("upi");
  const [busy, setBusy] = useState<null | "upi" | "placing">(null);
  const [error, setError] = useState<string | null>(null);

  const cur = s.currency;
  const india = cur === "INR";
  const hasCustom = s.cart.some((c) => bySlug(c.slug)?.madeToOrder);
  const codOk = india && !hasCustom;
  const ship = shipping(s.subtotal, cur);
  const codFee = pay === "cod" ? 49 : 0;
  const total = s.subtotal + ship + codFee;

  /* Guests log in first; the login page then asks for an address if none is saved. */
  useEffect(() => {
    if (s.ready && !s.user && !busy) router.replace("/login?next=/checkout");
  }, [s.ready, s.user, busy, router]);
  const [upiId, setUpiId] = useState<string | null>(null);

  const place = async () => {
    setError(null);
    const a = s.address;
    if (!s.user) return;
    if (!a) { setError("Add a delivery address first."); document.getElementById("co-delivery")?.scrollIntoView({ behavior: "smooth" }); return; }
    if (pay === "upi") { setBusy("upi"); await new Promise((r) => setTimeout(r, 1800)); }
    setBusy("placing");
    try {
      const res = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: s.cart.map((c) => ({ slug: c.slug, size: c.size, color: c.color, qty: c.qty })),
          contact: { name: a.name, phone: a.phone, email: s.user.email },
          address: { line1: [a.line1, a.area].filter(Boolean).join(", "), city: [a.city, a.state].filter(Boolean).join(", "), pin: a.pin, country: CURRENCIES[cur].country },
          payment: pay, currency: cur,
          gift: gift ? { note, hidePrices: hide } : null, channel: "web",
        }),
      });
      const o = await res.json();
      if (!res.ok) throw new Error(o.error);
      saveOrder(o);
      s.addOrder({ id: o.id, total: o.total, currency: cur, date: o.createdAt, slugs: s.cart.map((c) => c.slug) });
      s.clearCart();
      router.push(`/order/${o.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setBusy(null);
    }
  };

  if (!s.ready || (!s.user && !busy)) return <div className="co co-wait" aria-busy="true" />;

  if (s.cart.length === 0 && !busy) {
    return (
      <div className="co-empty">
        <Mark size={72} />
        <h1>Your bag is empty</h1>
        <p className="lede">Start with the winter wardrobe, or measure your Thakurji first.</p>
        <div><Link href="/collections/winter" className="btn btn-dark">Shop winter</Link> <Link href="/size-guide" className="btn btn-line">Measure</Link></div>
      </div>
    );
  }

  const PAYS: { id: Pay; t: string; d: string; icon: string; off?: string }[] = [
    { id: "upi", t: "UPI", d: "Any UPI app. Approve on your phone.", icon: "upi" },
    { id: "card", t: "Credit or debit card", d: india ? "Visa, Mastercard, RuPay, Amex" : "Visa, Mastercard, Amex. Charged in " + cur, icon: "card" },
    { id: "netbanking", t: "Net banking", d: "All major Indian banks", icon: "bank", off: india ? undefined : "India only" },
    { id: "cod", t: "Pay on delivery", d: "₹49 handling. Prepaid orders are dispatched first.", icon: "cash", off: !india ? "India only" : hasCustom ? "Not for made-to-order pieces" : undefined },
  ];

  return (
    <div className="co">
      <div className="co-main">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><button onClick={() => s.setBagOpen(true)}>Bag</button><span>/</span><span aria-current="page">Checkout</span></nav>
        <h1>Checkout</h1>

        <section className="co-step">
          <h2><span>1</span> Contact</h2>
          <div className="co-me">
            <Icon name="user" size={20} />
            <span><b>{s.user!.name}</b>{fmtPhone(s.user!.phone)}{s.user!.email ? ` · ${s.user!.email}` : ""} · order updates on WhatsApp</span>
            <Link href="/account/profile">Edit</Link>
          </div>
        </section>

        <section className="co-step" id="co-delivery">
          <h2><span>2</span> Delivery address</h2>
          <AddressBook pick />
          {!india && <p className="co-hint"><Icon name="globe" size={16} /> Express from Vrindavan in 5–8 days. Duties and taxes are included in the price, so nothing is due at the door.</p>}
          <label className="co-gift">
            <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} />
            <span className="co-gift-box"><Icon name="gift" size={20} /><span><b>This is a gift</b>Wrapped in cloth with a handwritten card.</span></span>
          </label>
          {gift && (
            <div className="co-gift-more">
              <label className="fld wide"><span>Card message</span><textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Jai Shri Radhe, for Ma’s Kanha…" /></label>
              <label className="chk"><input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} /><span>Leave prices out of the parcel</span></label>
            </div>
          )}
        </section>

        <section className="co-step">
          <h2><span>3</span> Payment</h2>
          <div className="co-pay">
            {PAYS.map((p) => (
              <label key={p.id} className={"co-pay-opt" + (pay === p.id ? " on" : "") + (p.off ? " off" : "")}>
                <input type="radio" name="pay" value={p.id} checked={pay === p.id} disabled={!!p.off} onChange={() => setPay(p.id)} />
                <Icon name={p.icon} size={22} />
                <span><b>{p.t}{p.id === "upi" && india && <em>Fastest</em>}</b>{p.off ?? p.d}</span>
              </label>
            ))}
          </div>
          {pay === "upi" && (
            <div className="co-upi">
              <span>Pay with</span>
              {s.upi.map((u) => <button type="button" key={u} className={"co-upi-app" + (upiId === u ? " on" : "")} onClick={() => setUpiId(upiId === u ? null : u)}>{u}</button>)}
              {["Google Pay", "PhonePe", "Paytm", "BHIM", ...(s.upi.length ? [] : ["Any UPI ID"])].map((a) => <span key={a} className="co-upi-app">{a}</span>)}
            </div>
          )}
          {error && <p className="co-err" role="alert">{error}</p>}
          {!s.address && <p className="co-hint"><Icon name="pin" size={16} /> Add a delivery address above to place the order.</p>}
          <button className="btn btn-kumkum buy btn-block co-place" onClick={place} disabled={!!busy || !s.ready || !s.address}>
            <Icon name="lock" size={16} /> {pay === "cod" ? `Place order · ${money(total, cur)}` : `Pay ${money(total, cur)}`}
          </button>
          <p className="co-legal">Prototype checkout: no real payment is taken. By placing the order you agree to the Fit Promise terms.</p>
        </section>
      </div>

      <aside className="co-sum">
        <h2>Your order</h2>
        <ul>
          {s.cart.map((c) => {
            const p = bySlug(c.slug);
            if (!p) return null;
            return (
              <li key={c.key}>
                <span className="co-sum-img"><Image src={p.images[0]} alt="" fill sizes="64px" /><i>{c.qty}</i></span>
                <span className="co-sum-name"><b>{p.name}</b>{c.size ? sizeLabel(p.fit, c.size) : ""}{c.color ? ` · ${c.color}` : ""}</span>
                <span>{money(priceFor(p, c.size) * c.qty, cur)}</span>
              </li>
            );
          })}
        </ul>
        <dl>
          <div><dt>Subtotal</dt><dd>{money(s.subtotal, cur)}</dd></div>
          <div><dt>{india ? "Delivery" : "Express shipping, duties paid"}</dt><dd>{ship === 0 ? "Free" : money(ship, cur)}</dd></div>
          {codFee > 0 && <div><dt>Pay-on-delivery handling</dt><dd>{money(codFee, cur)}</dd></div>}
          <div className="tot"><dt>Total</dt><dd>{money(total, cur)}</dd></div>
        </dl>
        <p className="co-sum-note"><Icon name="refresh" size={16} /> Fit Promise on every piece. {hasCustom ? "Made-to-order pieces get a photo check before cutting." : ""}</p>
      </aside>

      {busy === "upi" && (
        <div className="co-modal" role="dialog" aria-label="Waiting for UPI">
          <div className="co-modal-in">
            <span className="co-spin" />
            <b>Approve {money(total, cur)} in your UPI app</b>
            <p>A request has been sent to your phone. Keep this page open.</p>
          </div>
        </div>
      )}
    </div>
  );
}
