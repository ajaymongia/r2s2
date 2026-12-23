import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { FESTIVALS, festivalInfo, fmtDate, ORDER_BY_DAYS } from "@/lib/festivals";
import { Icon } from "@/components/Icon";
import { OptIn } from "../_components/OptIn";

export const metadata: Metadata = { title: "Festival calendar", description: "Every festival with order-by dates for India and abroad." };
export const revalidate = 3600;

export default function Festivals() {
  const now = new Date();
  const list = FESTIVALS.map((f) => ({ f, i: festivalInfo(f, now) })).filter((x) => x.i.daysLeft >= 0);
  const months = Array.from(new Set(list.map((x) => x.i.date.toLocaleDateString("en-IN", { month: "long", year: "numeric" }))));

  return (
    <>
      <section className="fp-hero">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Festival calendar</span></nav>
        <p className="eyebrow">Utsav calendar · उत्सव</p>
        <h1>The year, in shringar</h1>
        <p className="lede">Each festival with the last day to order: {ORDER_BY_DAYS.india} days ahead in India and {ORDER_BY_DAYS.abroad} days ahead abroad. Dates follow the panchang and can shift by a day in your city.</p>
      </section>
      <section className="fp">
        {months.map((m) => (
          <div key={m} className="fp-month">
            <h2>{m}</h2>
            <div className="fp-list">
              {list.filter((x) => x.i.date.toLocaleDateString("en-IN", { month: "long", year: "numeric" }) === m).map(({ f, i }) => (
                <article key={f.slug} className="fp-item" style={{ ["--fc" as string]: f.colour }}>
                  <div className="fp-img"><Image src={f.img} alt="" fill sizes="(max-width: 900px) 100vw, 30vw" /></div>
                  <div className="fp-date"><b>{i.date.getDate()}</b><span>{i.date.toLocaleDateString("en-IN", { weekday: "short" })}</span></div>
                  <div className="fp-body">
                    <span className="fp-in">{i.daysLeft === 0 ? "Today" : `In ${i.daysLeft} days`}</span>
                    <h3>{f.name} <span className="deva">{f.hindi}</span></h3>
                    <p>{f.blurb}</p>
                    {!f.quiet && <div className="fp-by">
                      <span className={i.indiaOpen ? "ok" : "late"}><Icon name="truck" size={16} /> India: {i.indiaOpen ? `order by ${fmtDate(i.orderIndia, { weekday: "short", day: "numeric", month: "short" })}` : "express dispatch only"}</span>
                      <span className={i.abroadOpen ? "ok" : "late"}><Icon name="globe" size={16} /> Abroad: {i.abroadOpen ? `order by ${fmtDate(i.orderAbroad, { weekday: "short", day: "numeric", month: "short" })}` : "closed for this festival"}</span>
                    </div>}
                    {!f.quiet && <Link href={`/collections/${f.collection}`} className="link-arrow">Shop the edit <Icon name="arrowRight" size={16} /></Link>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>
      <section className="remind">
        <div>
          <p className="eyebrow">Never miss a date</p>
          <h2>We message you a week before each order-by date</h2>
          <p>On WhatsApp. One or two messages per festival.</p>
        </div>
        <OptIn />
      </section>
    </>
  );
}
