import Image from "next/image";
import Link from "next/link";
import type { Order } from "@/lib/orders";
import { CURRENCIES, money } from "@/lib/money";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";
import { Flourish, Mandala } from "@/components/Ornament";
import { Celebrate } from "@/components/motion/Motion";

export function OrderView({ o }: { o: Order }) {
  const eta = new Date(o.eta).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  const steps = [
    { t: "Order confirmed", d: "We have your order and your Thakurji’s size.", done: true },
    { t: "Hand-finishing", d: "Your karigar checks seams, hooks and zari.", done: false },
    /* The packing video is for pieces above ₹2,000, as the shipping page says. */
    (o.currency === "INR" ? o.total : o.total / CURRENCIES[o.currency].perInr) >= 2000
      ? { t: "Dispatch video", d: "A short video of your piece being packed, on WhatsApp.", done: false }
      : { t: "Packed in cloth", d: "Checked and wrapped at our Vrindavan studio.", done: false },
    { t: "On the way", d: o.currency === "INR" ? "Tracked delivery." : "Express, duties paid.", done: false },
    { t: "Delivered", d: `By ${eta}.`, done: false },
  ];
  return (
    <div className="ord">
      <Celebrate id={o.id} />
      <div className="ord-head">
        <span className="ord-seal" data-seal><Mandala className="ord-seal-m" /><span className="ord-seal-in"><Mark size={60} plate /></span></span>
        <Flourish />
        <p className="eyebrow">Jai Shri Radhe</p>
        <h1>Thank you. Your order is placed.</h1>
        <p className="lede">Order <b>{o.id}</b>. Updates go to {o.contact.phone} on WhatsApp. Expected by <b>{eta}</b>.</p>
      </div>
      <div className="ord-grid">
        <ol className="ord-steps">
          {steps.map((s, k) => (
            <li key={s.t} className={s.done ? "done" : k === 1 ? "now" : ""}>
              <span className="ord-dot">{s.done ? <Icon name="check" size={14} stroke={2.4} /> : null}</span>
              <div><b>{s.t}</b><p>{s.d}</p></div>
            </li>
          ))}
        </ol>
        <aside className="co-sum">
          <h2>Summary</h2>
          <ul>
            {o.lines.map((l) => (
              <li key={l.slug + l.size}>
                <span className="co-sum-img"><Image src={l.img} alt="" fill sizes="64px" /><i>{l.qty}</i></span>
                <span className="co-sum-name"><b>{l.name}</b>{l.size ? `Size ${l.size}` : ""}{l.color ? ` · ${l.color}` : ""}</span>
                <span>{money(l.price * l.qty, o.currency)}</span>
              </li>
            ))}
          </ul>
          <dl>
            <div><dt>Subtotal</dt><dd>{money(o.subtotal, o.currency)}</dd></div>
            <div><dt>Shipping</dt><dd>{o.shipping ? money(o.shipping, o.currency) : "Free"}</dd></div>
            {o.codFee > 0 && <div><dt>Pay on delivery</dt><dd>{money(o.codFee, o.currency)}</dd></div>}
            <div className="tot"><dt>Total</dt><dd>{money(o.total, o.currency)}</dd></div>
          </dl>
          <p className="co-sum-note"><Icon name="pin" size={16} /> {o.address.line1}, {o.address.city} {o.address.pin}, {o.address.country}</p>
          {o.gift && <p className="co-sum-note"><Icon name="gift" size={16} /> Gift wrapped{o.gift.hidePrices ? ", prices left out" : ""}.</p>}
        </aside>
      </div>
      <div className="ord-cta">
        <Link href="/my-thakurji#wardrobe" className="btn btn-dark">See Thakurji’s wardrobe</Link>
        <Link href="/app" className="btn btn-line">Track in the app</Link>
      </div>
    </div>
  );
}

export function Missing({ id }: { id: string }) {
  return (
      <div className="co-empty">
        <Mark size={72} />
        <h1>Order {id}</h1>
        <p className="lede">We could not find this order on this device. Orders placed from this browser show here; place a new order to see tracking.</p>
        <Link href="/collections/all" className="btn btn-dark">Continue shopping</Link>
      </div>
  );
}
