"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useStore, type PlacedOrder } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { bySlug } from "@/lib/catalog";
import { money } from "@/lib/money";
import { loadOrder } from "@/lib/orderCache";
import { STAGES, etaOf, stageOf } from "@/lib/orderStage";
import type { Order } from "@/lib/orders";

export type Filter = "all" | "active" | "done";
const day = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

export function useOrderRows() {
  const s = useStore();
  const [full, setFull] = useState<Record<string, Order | null>>({});
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the browser copies once the store has loaded
    setFull(Object.fromEntries(s.orders.map((o) => [o.id, loadOrder(o.id)])));
  }, [s.orders]);
  return s.orders.map((o) => ({ o, f: full[o.id] ?? null, st: stageOf(o, full[o.id] ?? null) }));
}

export function OrderList({ filter = "all", limit }: { filter?: Filter; limit?: number }) {
  const s = useStore();
  const rows = useOrderRows().filter((r) => filter === "all" || (filter === "done" ? r.st === 3 : r.st < 3)).slice(0, limit);

  const again = (o: PlacedOrder, f: Order | null) => {
    const lines = f?.lines ?? o.slugs.map((slug) => ({ slug, qty: 1, size: undefined, color: undefined }));
    let n = 0;
    lines.forEach((l) => { if (bySlug(l.slug)) { s.add(l.slug, l.size, l.color, l.qty); n += l.qty; } });
    if (n) { s.notify(`${n} ${n === 1 ? "piece" : "pieces"} added to your bag`); s.setBagOpen(true); } else s.notify("These pieces are no longer made");
  };

  if (!rows.length) {
    return (
      <div className="acw-empty">
        <Icon name="box" size={28} />
        <b>{filter === "all" ? "No orders yet" : filter === "done" ? "Nothing delivered yet" : "Nothing in progress"}</b>
        <p>{filter === "all" ? "When you order a poshak or ittar, you can track it here." : "Orders show up here as they move along."}</p>
        {filter === "all" && <Link href="/collections/bestsellers" className="btn btn-kumkum">Shop bestsellers</Link>}
      </div>
    );
  }

  return (
    <ul className="acw-orders">
      {rows.map(({ o, f, st }) => {
        const pics = o.slugs.map((x) => bySlug(x)).filter(Boolean).slice(0, 3);
        const pieces = f ? f.lines.reduce((n, l) => n + l.qty, 0) : o.slugs.length;
        return (
          <li key={o.id} className="acw-order">
            <div className="acw-order-top">
              <span className="acw-order-pics">{pics.map((p) => <span key={p!.slug}><Image src={p!.images[0]} alt="" fill sizes="64px" /></span>)}</span>
              <span className="acw-order-txt">
                <span className={"acw-st s" + st}>{STAGES[st]}</span>
                <b>{st === 3 ? `Delivered ${day(etaOf(o, f))}` : `Arrives by ${day(etaOf(o, f))}`}</b>
                <em>{o.id} · placed {new Date(o.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</em>
              </span>
              <span className="acw-order-amt"><b>{money(o.total, o.currency)}</b><em>{pieces} {pieces === 1 ? "piece" : "pieces"}{f?.payment === "cod" ? " · pay on delivery" : ""}</em></span>
            </div>
            <ol className="acw-track" aria-label={`Status: ${STAGES[st]}`}>
              {STAGES.map((x, k) => <li key={x} className={k <= st ? "done" : ""}><i />{x}</li>)}
            </ol>
            <div className="acw-order-act">
              <Link href={`/order/${o.id}`} className="btn btn-line">Track and details</Link>
              <button type="button" className="btn btn-dark" onClick={() => again(o, f)}>Order again</button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
