"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useStore, type PlacedOrder } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { bySlug } from "@/lib/catalog";
import { money } from "@/lib/money";
import { loadOrder } from "@/lib/orderCache";
import type { Order } from "@/lib/orders";
import { NavBar, useT } from "../_components/ui";

/* Where an order is, worked out from its age and promised date. A real build reads this from the courier. */
const STAGES = [
  { en: "Confirmed", hi: "पुष्टि हुई" },
  { en: "Hand-finishing", hi: "हाथ से तैयार" },
  { en: "On the way", hi: "रास्ते में" },
  { en: "Delivered", hi: "पहुँच गया" },
];
function stageOf(o: PlacedOrder, full: Order | null) {
  const placed = new Date(o.date).getTime();
  const eta = full ? new Date(full.eta).getTime() : placed + 4 * 86_400_000;
  const now = Date.now();
  if (now >= eta) return 3;
  const p = (now - placed) / Math.max(1, eta - placed);
  return p < 0.08 ? 0 : p < 0.55 ? 1 : 2;
}

type Filter = "all" | "active" | "done";

export default function Orders() {
  const s = useStore();
  const t = useT();
  const [filter, setFilter] = useState<Filter>("all");
  const [full, setFull] = useState<Record<string, Order | null>>({});

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the browser copies once the store has loaded
    setFull(Object.fromEntries(s.orders.map((o) => [o.id, loadOrder(o.id)])));
  }, [s.orders]);

  const rows = s.orders.map((o) => ({ o, f: full[o.id] ?? null, st: stageOf(o, full[o.id] ?? null) }));
  const shown = rows.filter((r) => filter === "all" || (filter === "done" ? r.st === 3 : r.st < 3));

  const again = (o: PlacedOrder, f: Order | null) => {
    const lines = f?.lines ?? o.slugs.map((slug) => ({ slug, qty: 1, size: undefined, color: undefined }));
    let n = 0;
    lines.forEach((l) => { if (bySlug(l.slug)) { s.add(l.slug, l.size, l.color, l.qty); n += l.qty; } });
    s.notify(n ? t(`${n} ${n === 1 ? "piece" : "pieces"} added to your bag`, `${n} बैग में जोड़े`) : t("These pieces are no longer made", "ये अब उपलब्ध नहीं"));
  };

  return (
    <div className="m-page or">
      <NavBar title={t("My Orders", "मेरे ऑर्डर")} />
      <header className="m-plain-head"><h1>{t("My Orders", "मेरे ऑर्डर")}</h1></header>

      {!s.user ? (
        <div className="or-empty">
          <span className="or-empty-ico"><Icon name="lock" size={34} /></span>
          <b>{t("Sign in to see your orders", "ऑर्डर देखने के लिए साइन इन करें")}</b>
          <p>{t("Track each order from hand-finishing to your door, reorder in one tap and get help with exchanges.", "हर ऑर्डर ट्रैक करें, एक टैप में दोबारा मँगाएँ।")}</p>
          <Link href="/app/login?next=/app/orders" className="m-btn primary">{t("Sign in or create account", "साइन इन या खाता बनाएँ")}</Link>
        </div>
      ) : (<>
      {s.orders.length > 0 && (
        <div className="or-filters" role="tablist" aria-label={t("Filter orders", "ऑर्डर छाँटें")}>
          {([["all", t("All", "सभी")], ["active", t("In progress", "जारी")], ["done", t("Delivered", "पहुँचे")]] as const).map(([k, l]) => (
            <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>
              {l}<i>{k === "all" ? rows.length : rows.filter((r) => (k === "done" ? r.st === 3 : r.st < 3)).length}</i>
            </button>
          ))}
        </div>
      )}

      {s.orders.length === 0 ? (
        <div className="or-empty">
          <span className="or-empty-ico"><Icon name="box" size={34} /></span>
          <b>{t("No orders yet", "अभी कोई ऑर्डर नहीं")}</b>
          <p>{t("When you order, you can track it here, from hand-finishing to your door.", "ऑर्डर करने के बाद यहाँ ट्रैक करें।")}</p>
          <Link href="/app/shop" className="m-btn primary">{t("Start shopping", "खरीदारी शुरू करें")}</Link>
        </div>
      ) : shown.length === 0 ? (
        <p className="or-none">{filter === "done" ? t("Nothing delivered yet.", "अभी कुछ नहीं पहुँचा।") : t("Nothing in progress.", "अभी कुछ जारी नहीं।")}</p>
      ) : (
        <div className="or-list">
          {shown.map(({ o, f, st }) => {
            const imgs = (f?.lines.map((l) => l.img) ?? o.slugs.map((x) => bySlug(x)?.images[0]).filter(Boolean) as string[]).slice(0, 3);
            const count = f ? f.lines.reduce((n, l) => n + l.qty, 0) : o.slugs.length;
            const eta = f ? new Date(f.eta) : null;
            return (
              <article key={o.id} className="or-card">
                <Link href={`/app/order/${o.id}`} className="or-top">
                  <span className="or-imgs">{imgs.map((src, k) => <span key={k} className="or-img"><Image src={src} alt="" fill sizes="64px" /></span>)}</span>
                  <span className="or-info">
                    <span className={"or-stage s" + st}><i />{t(STAGES[st].en, STAGES[st].hi)}</span>
                    <b>{st === 3 ? t("Delivered", "पहुँच गया") : eta ? t(`Arrives by ${eta.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}`, `${eta.toLocaleDateString("en-IN", { day: "numeric", month: "short" })} तक`) : t("Being prepared", "तैयार हो रहा है")}</b>
                    <em>{o.id} · {new Date(o.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</em>
                  </span>
                  <Icon name="chevronRight" size={18} />
                </Link>
                <ol className="or-steps" aria-label={t("Progress", "प्रगति")}>{STAGES.map((x, k) => <li key={x.en} className={k <= st ? "done" : ""} />)}</ol>
                <div className="or-foot">
                  <span>{count} {count === 1 ? t("piece", "पीस") : t("pieces", "पीस")} · <b>{money(o.total, o.currency)}</b>{f?.payment === "cod" && st < 3 ? <em> · {t("pay on delivery", "डिलीवरी पर भुगतान")}</em> : null}</span>
                  <span className="or-acts">
                    <Link href={`/app/order/${o.id}`} className="or-btn">{t("Track", "ट्रैक")}</Link>
                    <button className="or-btn primary" onClick={() => again(o, f)}>{t("Order again", "फिर मँगाएँ")}</button>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      </>)}

      <Link href="/app/account" className="or-help"><Icon name="hand" size={18} /><span><b>{t("Need help with an order?", "ऑर्डर में मदद चाहिए?")}</b><em>{t("Exchanges under the Fit Promise, delivery questions", "फ़िट प्रॉमिस, डिलीवरी")}</em></span><Icon name="chevronRight" size={16} /></Link>
    </div>
  );
}
