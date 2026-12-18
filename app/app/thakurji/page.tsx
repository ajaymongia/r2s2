"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore, type Thakurji } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { DEITIES, PRODUCTS, bySlug } from "@/lib/catalog";
import { findSize } from "@/lib/sizing";
import { CURRENCIES, money, type Currency } from "@/lib/money";
import { MCard, Sheet, ThakurjiForm, fitsThakurji, useT, NavBar } from "../_components/ui";

export default function ThakurjiTab() {
  const s = useStore();
  const t = useT();
  const [form, setForm] = useState<null | "new" | Thakurji>(null);
  const [cur, setCur] = useState(false);
  const owned = Array.from(new Set(s.orders.flatMap((o) => o.slugs))).map((x) => bySlug(x)).filter((x): x is NonNullable<typeof x> => !!x);
  const saved = s.wishlist.map((x) => bySlug(x)).filter((x): x is NonNullable<typeof x> => !!x);

  return (
    <div className="m-page">
      <NavBar title={t("My Thakurji", "मेरे ठाकुर जी")} />
      <header className="m-plain-head with-back">
        <Link href="/app/account" className="m-back" aria-label={t("Back to account", "खाते पर वापस")}><Icon name="chevronLeft" size={24} /></Link>
        <h1>{t("My Thakurji", "मेरे ठाकुर जी")}</h1>
        <button className="m-icon-btn" onClick={() => setForm("new")} aria-label="Add a Thakurji"><Icon name="plus" size={22} /></button>
      </header>

      <div className="m-tj-rail">
        {s.thakurjis.map((tj) => {
          const d = DEITIES.find((x) => x.id === tj.deity)!;
          const r = findSize(tj.fit, tj.heightIn).row;
          const n = PRODUCTS.filter((p) => fitsThakurji(p, tj)).length;
          const on = s.active?.id === tj.id;
          return (
            <article key={tj.id} className={"m-tj" + (on ? " on" : "")}>
              <Image src={d.img} alt="" fill sizes="300px" className="m-tj-bg" />
              <div className="m-tj-in">
                <div className="m-tj-top">
                  {on ? <span className="m-pill light"><Icon name="check" size={12} stroke={2.4} /> {t("Shopping for", "चयनित")}</span> : <button className="m-pill glass" onClick={() => s.setActive(tj.id)}>{t("Shop for", "चुनें")} {tj.name}</button>}
                  <button className="m-glass sm" onClick={() => setForm(tj)} aria-label={`Edit ${tj.name}`}><Icon name="ruler" size={16} /></button>
                </div>
                <div>
                  <h2>{tj.name}</h2>
                  <span className="deva">{d.hindi}</span>
                </div>
                <dl>
                  <div><dt>{t("Height", "ऊँचाई")}</dt><dd>{tj.heightIn}″</dd></div>
                  <div><dt>{t("Size", "नाप")}</dt><dd>{r?.size ?? "MTM"}</dd></div>
                  <div><dt>{t("Fits now", "उपलब्ध")}</dt><dd>{n}</dd></div>
                </dl>
              </div>
            </article>
          );
        })}
        <button className="m-tj add" onClick={() => setForm("new")}>
          <Icon name="plus" size={28} />
          <b>{t("Add a Thakurji", "ठाकुर जी जोड़ें")}</b>
          <span>{t("Each one keeps their own size", "हर एक का अपना नाप")}</span>
        </button>
      </div>

      <section className="m-sec">
        <div className="m-sec-h"><h2>{t("Wardrobe", "अलमारी")}</h2><span className="m-sec-note">{owned.length} {owned.length === 1 ? t("piece", "पोशाक") : t("pieces", "पोशाकें")}</span></div>
        {owned.length ? (
          <div className="m-rail">{owned.map((p) => <MCard key={p.slug} p={p} w={140} />)}</div>
        ) : (
          <div className="m-empty-card"><Icon name="box" size={22} /><span>{t("Pieces you order land here, so the weekly plan can use them.", "आपके ऑर्डर यहाँ दिखेंगे।")}</span></div>
        )}
      </section>

      <section className="m-sec" id="saved">
        <div className="m-sec-h"><h2>{t("Saved", "सहेजे गए")}</h2><span className="m-sec-note">{saved.length}</span></div>
        {saved.length ? (
          <div className="m-rail">{saved.map((p) => <MCard key={p.slug} p={p} w={140} />)}</div>
        ) : (
          <div className="m-empty-card"><Icon name="heart" size={22} /><span>{t("Tap the heart on anything to keep it here.", "दिल दबाकर सहेजें।")}</span></div>
        )}
      </section>

      <section className="m-sec" id="reminders">
        <div className="m-sec-h"><h2>{t("Reminders on WhatsApp", "व्हाट्सएप पर याद")}</h2></div>
        {!s.user ? (
          <Link href="/app/login?next=/app/thakurji" className="or-sign"><Icon name="bell" size={18} /><span>{t("Sign in with your mobile number to get reminders on WhatsApp", "व्हाट्सएप पर याद पाने के लिए साइन इन करें")}</span><Icon name="chevronRight" size={16} /></Link>
        ) : <div className="m-group">
          {([["festivals", t("Festival order-by dates", "उत्सव की अंतिम तिथि"), t("A week before each one", "हर उत्सव से एक हफ़्ता पहले")], ["season", t("Seasonal wardrobe", "मौसम की पोशाक"), t("When it is time for velvet, or mulmul", "मखमल या मलमल का समय")], ["weekly", t("Saptahik poshak", "साप्ताहिक पोशाक"), t("Sunday evening, for the week ahead", "हर रविवार शाम")]] as const).map(([k, a, b]) => (
            <label key={k} className="m-row">
              <span><b>{a}</b><em>{b}</em></span>
              <input type="checkbox" className="m-toggle" checked={s.reminders[k]} onChange={(e) => s.setReminder(k, e.target.checked)} />
            </label>
          ))}
        </div>}
      </section>

      <Sheet open={!!form} onClose={() => setForm(null)} title={form === "new" ? t("Add a Thakurji", "ठाकुर जी जोड़ें") : form ? form.name : ""} tall>
        {form && (
          <>
            <ThakurjiForm key={form === "new" ? "new" : form.id} initial={form === "new" ? undefined : form} onDone={(tj) => { s.setActive(tj.id); setForm(null); s.notify(t(`${tj.name} saved`, "सहेजा गया")); }} />
            {form !== "new" && <button className="m-btn ghost block danger" onClick={() => { s.removeThakurji(form.id); setForm(null); }}>{t("Remove", "हटाएँ")} {form.name}</button>}
          </>
        )}
      </Sheet>

      <Sheet open={cur} onClose={() => setCur(false)} title={t("Deliver to", "डिलीवरी")}>
        <div className="m-list">
          {(Object.keys(CURRENCIES) as Currency[]).map((c) => (
            <button key={c} className={"m-list-row" + (s.currency === c ? " on" : "")} onClick={() => { s.setCurrency(c); setCur(false); }}>
              <span className="m-flag">{CURRENCIES[c].flag}</span>
              <span><b>{CURRENCIES[c].country}</b><em>{c === "INR" ? t("Free delivery over ₹999 · pay on delivery", "₹999 से ऊपर मुफ़्त") : t(`Prices in ${c}, duties paid · 5–8 days`, `${c} में, शुल्क सहित`)}</em></span>
              {s.currency === c && <Icon name="check" size={20} stroke={2.2} />}
            </button>
          ))}
        </div>
      </Sheet>
    </div>
  );
}
