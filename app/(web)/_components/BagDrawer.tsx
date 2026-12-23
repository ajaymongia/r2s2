"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { burstFrom } from "@/components/motion/petals";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { DEITIES, bySlug, priceFor, sizeLabel } from "@/lib/catalog";
import { CURRENCIES, convert, money } from "@/lib/money";
import { sizeFor } from "@/lib/sizing";

export function BagDrawer() {
  const { cart, bagOpen, setBagOpen, setQty, remove, subtotal, currency, count, active, user, ready } = useStore();

  useEffect(() => {
    document.body.style.overflow = bagOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setBagOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bagOpen, setBagOpen]);

  const threshold = CURRENCIES[currency].freeShip;
  const local = convert(subtotal, currency);
  const pct = Math.min(100, (local / threshold) * 100);
  const gap = threshold - local;
  const meter = useRef<HTMLDivElement>(null);
  const wasShort = useRef<boolean | null>(null);
  const unlocked = gap <= 0 && cart.length > 0;

  // celebrate the moment free delivery unlocks, not every time the bag opens
  useEffect(() => {
    if (wasShort.current === true && unlocked && bagOpen) setTimeout(() => burstFrom(meter.current, { count: 22, power: 7, kinds: ["gold", "gold", "marigold"] }), 450);
    wasShort.current = cart.length > 0 ? !unlocked : wasShort.current;
  }, [unlocked, bagOpen, cart.length]);

  return (
    <div className={"w-bag" + (bagOpen ? " open" : "")} aria-hidden={!bagOpen}>
      <div className="w-drawer-scrim" onClick={() => setBagOpen(false)} />
      <aside className="w-bag-panel" role="dialog" aria-label="Your bag">
        <div className="w-bag-head">
          <h2>Your bag <span>{count}</span></h2>
          <button className="w-ico" aria-label="Close bag" onClick={() => setBagOpen(false)}><Icon name="close" /></button>
        </div>
        {cart.length > 0 && (
          <div className="w-bag-ship">
            <p>{gap > 0 ? <>You are <b>{new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en", { style: "currency", currency, maximumFractionDigits: 0 }).format(gap)}</b> away from free {currency === "INR" ? "delivery" : "express shipping"}</> : <><b>Free {currency === "INR" ? "delivery" : "express shipping, duties paid"}</b> on this order</>}</p>
            <div className={"w-bag-meter" + (unlocked ? " done" : "")} ref={meter}><i style={{ width: pct + "%" }} /></div>
          </div>
        )}
        <div className="w-bag-list">
          {cart.length === 0 && (
            <div className="w-bag-empty">
              <span className="w-bag-empty-ico"><Icon name="bag" size={28} /></span>
              <h3>Nothing in the bag yet</h3>
              <p>Choose a Thakurji to see poshak in their size, or start with an ittar.</p>
              <div className="w-bag-empty-dei">
                {DEITIES.map((d) => (
                  <Link key={d.id} href={`/collections/${d.id}`} onClick={() => setBagOpen(false)}>
                    <span><Image src={d.img} alt="" fill sizes="64px" /></span>{d.name}
                  </Link>
                ))}
              </div>
              <Link href="/collections/poshak" className="btn btn-kumkum btn-block" onClick={() => setBagOpen(false)}>Shop all poshak</Link>
              <Link href="/collections/ittar" className="link-arrow" onClick={() => setBagOpen(false)}>Browse ittar <Icon name="arrowRight" size={16} /></Link>
            </div>
          )}
          {cart.map((c) => {
            const p = bySlug(c.slug);
            if (!p) return null;
            const fit = active ? sizeFor(p, active.fit, active.heightIn) : null;
            return (
              <div key={c.key} className="w-bag-item">
                <Link href={`/products/${p.slug}`} className="w-bag-img" onClick={() => setBagOpen(false)}><Image src={p.images[0]} alt="" fill sizes="96px" /></Link>
                <div className="w-bag-info">
                  <div className="w-bag-row"><b>{p.name}</b><span>{money(priceFor(p, c.size) * c.qty, currency)}</span></div>
                  <p>{c.size ? sizeLabel(p.fit, c.size) : ""}{c.color ? ` · ${c.color}` : ""}{p.madeToOrder ? " · made to order" : ""}</p>
                  {active && c.size && c.size !== "Free" && (
                    fit === c.size
                      ? <p className="w-bag-fit ok"><Icon name="check" size={14} stroke={2} /> Fits {active.name}</p>
                      : <p className="w-bag-fit"><Icon name="ruler" size={14} /> {active.name} is {active.heightIn}″. {fit ? `Size ${sizeLabel(p.fit, fit)} fits better.` : "Check the size."}</p>
                  )}
                  <div className="w-bag-row">
                    <div className="qty">
                      <button aria-label="Fewer" onClick={() => setQty(c.key, c.qty - 1)}><Icon name="minus" size={14} /></button>
                      <span>{c.qty}</span>
                      <button aria-label="More" onClick={() => setQty(c.key, c.qty + 1)}><Icon name="plus" size={14} /></button>
                    </div>
                    <button className="w-bag-rm" onClick={() => remove(c.key)}>Remove</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {cart.length > 0 && (
          <div className="w-bag-foot">
            <div className="w-bag-row total"><span>Subtotal</span><b>{money(subtotal, currency)}</b></div>
            <p className="w-bag-note">{currency === "INR" ? "Inclusive of GST. UPI, cards and net banking at checkout." : `Final price in ${currency}: duties and taxes are included, nothing to pay at the door.`}</p>
            {ready && !user
              ? <Link href="/login?next=%2Fcheckout" className="btn btn-kumkum buy btn-block" onClick={() => setBagOpen(false)}>Login to check out <Icon name="arrowRight" size={16} /></Link>
              : <Link href="/checkout" className="btn btn-kumkum buy btn-block" onClick={() => setBagOpen(false)}>Checkout <Icon name="lock" size={16} /></Link>}
            <p className="w-bag-promise"><Icon name="refresh" size={16} /> Fit Promise: free exchange on any unused piece.</p>
          </div>
        )}
      </aside>
    </div>
  );
}

export function Toast() {
  const { toast } = useStore();
  return <div className={"toast" + (toast ? " on" : "")} role="status" aria-live="polite"><Icon name="check" size={16} stroke={2} />{toast}</div>;
}
