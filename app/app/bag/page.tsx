"use client";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { PRODUCTS, bySlug, priceFor, sizeLabel } from "@/lib/catalog";
import { CURRENCIES, convert, money } from "@/lib/money";
import { MCard, Qty, fitsThakurji, useT, NavBar } from "../_components/ui";

export default function Bag() {
  const s = useStore();
  const t = useT();
  const cur = s.currency;
  const india = cur === "INR";
  const freeAt = CURRENCIES[cur].freeShip;
  const local = convert(s.subtotal, cur);
  const short = Math.max(0, freeAt - local);
  if (!s.cart.length) {
    const picks = (s.active ? PRODUCTS.filter((p) => fitsThakurji(p, s.active)) : PRODUCTS).slice(0, 4);
    return (
      <div className="m-page">
      <NavBar title={t("Bag", "बैग")} />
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
      <NavBar title={t("Bag", "बैग")} />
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
            <li key={c.key ?? `${c.slug}-${c.size ?? ""}-${c.color ?? ""}`} className="m-bag-item">
              <Link href={`/app/p/${p.slug}`} className="m-bag-img"><Image src={p.images[0]} alt="" fill sizes="96px" /></Link>
              <div className="m-bag-info">
                <b>{p.name}</b>
                <span>{[c.size ? sizeLabel(p.fit, c.size) : null, c.color].filter(Boolean).join(" · ")}</span>
                {warn ? <em className="warn"><Icon name="ruler" size={12} /> {t(`${s.active!.name} needs ${fit ? sizeLabel(p.fit, fit) : "a custom size"}`, "नाप जाँचें")}</em> : fit && c.size === fit ? <em className="ok"><Icon name="check" size={12} stroke={2.4} /> {t(`Fits ${s.active!.name}`, "सही नाप")}</em> : null}
                <div className="m-bag-row">
                  <Qty value={c.qty} onChange={(v) => (v < 1 ? s.remove(c.key) : s.setQty(c.key, v))} />
                  <b>{money(priceFor(p, c.size) * c.qty, cur)}</b>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="m-group sum">
        <p className="co-h">{t(`Price details · ${s.count} ${s.count === 1 ? "piece" : "pieces"}`, `मूल्य विवरण · ${s.count}`)}</p>
        <div className="m-sum"><span>{t("Price", "कीमत")}</span><b>{money(s.subtotal, cur)}</b></div>
        <div className="m-sum"><span>{india ? t("Delivery", "डिलीवरी") : t("Express, duties paid", "एक्सप्रेस")}</span><em className="m-sum-later">{t("After address", "पता डालने के बाद")}</em></div>
        <div className="m-sum tot"><span>{t("Estimated total", "अनुमानित कुल")}</span><b>{money(s.subtotal, cur)}</b></div>
      </div>
      <div className="bg-note">
        <Icon name="pin" size={18} />
        <span>{t("Final price is shown after you add your delivery address. It includes delivery and any pay-on-delivery fee.", "पता डालने के बाद अंतिम कीमत दिखेगी, डिलीवरी सहित।")}</span>
      </div>
      <p className="m-fine center"><Icon name="refresh" size={14} /> {t("Fit Promise: if it doesn’t fit, we exchange it free.", "नाप सही न हो तो मुफ़्त बदलाव।")}</p>

      <div className="m-buybar bg-bar">
        <div className="m-buybar-price"><b>{money(s.subtotal, cur)}</b><span>{t("+ delivery at checkout", "+ डिलीवरी")}</span></div>
        <Link href={s.user ? "/app/checkout" : "/app/login?next=/app/checkout"} className="m-btn primary buy grow">{s.user ? t("Continue", "आगे बढ़ें") : t("Sign in to check out", "साइन इन करके आगे बढ़ें")} <Icon name="arrowRight" size={18} /></Link>
      </div>
    </div>
  );
}
