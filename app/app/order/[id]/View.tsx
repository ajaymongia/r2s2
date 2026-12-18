import Image from "next/image";
import Link from "next/link";
import type { Order } from "@/lib/orders";
import { money } from "@/lib/money";
import { Icon } from "@/components/DuoIcon";
import { Mark } from "@/components/Logo";
import { Celebrate } from "@/components/motion/Motion";
import { Toran } from "@/components/Ornament";

export function AppOrderView({ o }: { o: Order }) {
  const eta = new Date(o.eta);
  const steps = [
    { t: "Confirmed", d: "Size and colour locked in", icon: "check" },
    { t: "Hand-finishing", d: "Karigar checks every hook and seam", icon: "hand" },
    ...(o.total >= 2000 ? [{ t: "Dispatch video", d: "Sent to you on WhatsApp", icon: "video" }] : [{ t: "Packed in cloth", d: "Checked and wrapped at our Vrindavan studio", icon: "box" }]),
    { t: "On the way", d: o.currency === "INR" ? "Tracked delivery" : "Express, duties paid", icon: "truck" },
    { t: "Delivered", d: eta.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }), icon: "home" },
  ];
  return (
    <div className="m-page m-order">
      <Celebrate id={"app-" + o.id} host=".m-device" />
      <header className="m-order-hero">
        <Toran id="m-ord-toran" className="m-order-toran" />
        <Link href="/app" className="m-glass dark" aria-label="Close"><Icon name="close" size={20} /></Link>
        <span className="m-order-burst" data-seal><Icon name="check" size={34} stroke={2.4} /></span>
        <p className="deva">जय श्री राधे</p>
        <h1>Order placed</h1>
        <span>{o.id} · arrives by {eta.toLocaleDateString("en-IN", { day: "numeric", month: "long" })}</span>
      </header>

      <section className="m-sec">
        <ol className="m-track">
          {steps.map((s, k) => (
            <li key={s.t} className={k === 0 ? "done" : k === 1 ? "now" : ""}>
              <span className="m-track-dot"><Icon name={s.icon} size={15} stroke={k === 0 ? 2.4 : 1.7} /></span>
              <div><b>{s.t}</b><em>{s.d}</em></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="m-sec">
        <div className="m-group">
          {o.lines.map((l) => (
            <div key={l.slug + (l.size ?? "")} className="m-row static">
              <span className="m-row-img"><Image src={l.img} alt="" fill sizes="56px" /></span>
              <span><b>{l.name}</b><em>{[l.size && `Size ${l.size}`, l.color, `× ${l.qty}`].filter(Boolean).join(" · ")}</em></span>
              <small>{money(l.price * l.qty, o.currency)}</small>
            </div>
          ))}
          <div className="m-sum"><span>Shipping</span><b>{o.shipping ? money(o.shipping, o.currency) : "Free"}</b></div>
          {o.codFee > 0 && <div className="m-sum"><span>Pay-on-delivery handling</span><b>{money(o.codFee, o.currency)}</b></div>}
          <div className="m-sum tot"><span>{o.payment === "cod" ? "To pay on delivery" : "Paid"}</span><b>{money(o.total, o.currency)}</b></div>
        </div>
        <p className="m-fine"><Icon name="pin" size={14} /> {o.contact.name}, {o.address.line1}, {o.address.city} {o.address.pin}</p>
      </section>

      <div className="m-order-cta">
        <Link href="/app/orders" className="m-btn ghost grow">My orders</Link>
        <Link href="/app" className="m-btn primary grow">Order more</Link>
      </div>
    </div>
  );
}

export function Missing({ id }: { id: string }) {
  return (
      <div className="m-page m-order-miss">
        <Mark size={80} />
        <b>Order {id}</b>
        <p>We could not find this order on this device.</p>
        <Link href="/app" className="m-btn primary">Back to home</Link>
      </div>
  );
}
