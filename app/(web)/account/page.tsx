"use client";
import Link from "next/link";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { addrFull } from "@/lib/address";
import { OrderList } from "./OrderList";

export default function AccountOverview() {
  const s = useStore();
  if (!s.user) return null;
  const tiles = [
    { href: "/account/orders", icon: "box", t: "Orders", d: s.orders.length ? `${s.orders.length} placed` : "None yet" },
    { href: "/account/addresses", icon: "pin", t: "Addresses", d: s.addresses.length ? `${s.addresses.length} saved` : "Add one" },
    { href: "/account/payments", icon: "upi", t: "Payment methods", d: s.upi.length ? `${s.upi.length} UPI ${s.upi.length === 1 ? "ID" : "IDs"}` : "Add UPI" },
    { href: "/my-thakurji#saved", icon: "heart", t: "Saved", d: s.wishlist.length ? `${s.wishlist.length} ${s.wishlist.length === 1 ? "piece" : "pieces"}` : "Nothing yet" },
  ];
  return (
    <>
      <header className="acw-head"><h1>Radhe Radhe, {s.user.name.split(" ")[0]}</h1><p>Your orders, addresses and payment methods in one place.</p></header>
      <div className="acw-tiles">
        {tiles.map((x) => <Link key={x.t} href={x.href} className="acw-tile"><span className="acw-tile-ico"><Icon name={x.icon} size={22} /></span><b>{x.t}</b><em>{x.d}</em></Link>)}
      </div>

      <section className="acw-sec">
        <header><h2>Latest order</h2>{s.orders.length > 1 && <Link href="/account/orders">All orders <Icon name="chevronRight" size={16} /></Link>}</header>
        <OrderList limit={1} />
      </section>

      <div className="acw-two">
        <section className="acw-card">
          <header><h2>Delivering to</h2><Link href="/account/addresses">{s.address ? "Change" : "Add"}</Link></header>
          {s.address ? <p className="acw-addr"><b>{s.address.kind} · {s.address.name}</b>{addrFull(s.address)}</p> : <p className="acw-muted">No address saved yet. Add one and checkout takes one click.</p>}
        </section>
        <section className="acw-card">
          <header><h2>Reminders on WhatsApp</h2></header>
          <div className="mt-rem">
            {([["festivals", "Festival order-by dates", "A week before each one"], ["season", "Seasonal wardrobe", "When it is time for velvet, or for mulmul"], ["weekly", "Saptahik shringar", "A weekly plan from your own wardrobe"]] as const).map(([k, t, d]) => (
              <label key={k} className="mt-switch">
                <span><b>{t}</b>{d}</span>
                <input type="checkbox" checked={s.reminders[k]} onChange={(e) => s.setReminder(k, e.target.checked)} />
                <i aria-hidden />
              </label>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
