"use client";
import { burstFrom } from "@/components/motion/petals";
import { Countdown } from "@/components/motion/Motion";
import { Mandala } from "@/components/Ornament";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { DEITIES, PRODUCTS, bySlug, type Product } from "@/lib/catalog";
import { FESTIVALS, festivalInfo, fmtDate } from "@/lib/festivals";
import { POSTS } from "@/lib/community";
import { Avatar, MCard, Sheet, ThakurjiForm, fitsThakurji, useT, device } from "./_components/ui";

/* Weekday colours as many homes follow them. Sampradayas differ, so this is a suggestion. */
const WEEK = [
  { en: "Sun", hi: "रवि", colour: "Gulabi", hex: "#D45C86", seated: "gota-phool-poshak", standing: "kishori-lehenga", devi: "devi-chanderi-lehenga" },
  { en: "Mon", hi: "सोम", colour: "Shwet", hex: "#EFE8D8", seated: "rajkumar-zardozi-poshak", standing: "yugal-rajsi-tissue-set", devi: "devi-chanderi-lehenga" },
  { en: "Tue", hi: "मंगल", colour: "Laal", hex: "#B0192B", seated: "gota-phool-poshak", standing: "yugal-makhmal-set", devi: "devi-banarasi-tissue-lehenga" },
  { en: "Wed", hi: "बुध", colour: "Hara", hex: "#3E7D3A", seated: "makhmal-moti-poshak", standing: "yugal-shishir-oon-set", devi: "gota-lehenga-patka" },
  { en: "Thu", hi: "गुरु", colour: "Peela", hex: "#E2B33B", seated: "kambal-oon-poshak", standing: "shyam-dhoti-patka", devi: "devi-banarasi-tissue-lehenga" },
  { en: "Fri", hi: "शुक्र", colour: "Aasmani", hex: "#7FA7D3", seated: "grishma-mulmul-jhabla", standing: "yugal-grishma-cotton-set", devi: "devi-makhmal-poshak" },
  { en: "Sat", hi: "शनि", colour: "Neela", hex: "#1D2C5E", seated: "grishma-mulmul-jhabla", standing: "yugal-grishma-cotton-set", devi: "devi-makhmal-poshak" },
] as const;

const STORIES = [
  { id: "aaj", label: "Aaj", img: "/img/p/kambal-oon-poshak.jpg", title: "Today’s shringar", text: "Hand-knitted wool and a kundan mor mukut for a cold morning in Vrindavan.", href: "/app/p/kambal-oon-poshak", cta: "Shop this look" },
  { id: "gita", label: "Gita Jayanti", img: "/img/p/mor-pankh-kundan-mukut.jpg", title: "Gita Jayanti, 20 Dec", text: "Pitambar and a fresh mor mukut. Order by 15 December for delivery in India.", href: "/app/shop?c=festive", cta: "See the edit" },
  { id: "new", label: "New", img: "/img/p/makhmal-moti-poshak.jpg", title: "Winter is here", text: "Wool, velvet and razai sets, sized in inches for every Thakurji.", href: "/app/shop?c=winter", cta: "Shop winter" },
  { id: "karigar", label: "Karigar", img: "/img/cr-karigar.jpg", title: "Meet Rafiq bhai", text: "Third-generation zardozi in Bareilly. Every Utsav poshak passes through his frame.", href: "/app/darshan", cta: "Watch him work" },
  { id: "consult", label: "Live", img: "/img/p/yugal-shishir-oon-set.jpg", title: "Ask a sevak", text: "Unsure of a size or a festival look? A 15-minute video call with our Vrindavan team, free.", href: "/app?consult=1", cta: "Book a call" },
];

const NOTES = [
  { icon: "calendar", t: "Gita Jayanti order-by is tomorrow", d: "Order by 15 Dec for delivery in India.", when: "now" },
  { icon: "video", t: "Your dispatch videos arrive on WhatsApp", d: "We film every piece as it is packed.", when: "2h" },
  { icon: "leaf", t: "Time for winter layers", d: "Night temperatures in your city fall below 12° this week.", when: "1d" },
];

export default function Aaj() {
  const s = useStore();
  const t = useT();
  const [switcher, setSwitcher] = useState(false);
  const [adding, setAdding] = useState(false);
  const [story, setStory] = useState<number | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const [bell, setBell] = useState(false);
  const [consult, setConsult] = useState(false);
  const [slot, setSlot] = useState<string | null>(null);
  const [day, setDay] = useState(new Date().getDay());

  useEffect(() => { if (new URLSearchParams(location.search).get("consult")) setConsult(true); }, []);

  const now = new Date();
  const hour = now.getHours();
  const hello = hour < 12 ? t("Suprabhat", "सुप्रभात") : hour < 17 ? t("Radhe Radhe", "राधे राधे") : t("Shubh sandhya", "शुभ संध्या");
  const a = s.active;
  const next = FESTIVALS.map((f) => ({ f, i: festivalInfo(f) })).find((x) => x.i.daysLeft >= 0)!;
  const india = s.currency === "INR";
  const orderBy = india ? next.i.orderIndia : next.i.orderAbroad;
  const open = india ? next.i.indiaOpen : next.i.abroadOpen;
  const daysToOrder = Math.round((orderBy.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86_400_000);

  const fits = useMemo(() => (a ? PRODUCTS.filter((p) => fitsThakurji(p, a)) : PRODUCTS.filter((p) => p.badge === "Bestseller" || p.badge === "New")).slice(0, 8), [a]);
  const w = WEEK[day];
  const pick: Product | undefined = bySlug(a ? w[a.fit] : w.seated);
  const owned = new Set(s.orders.flatMap((o) => o.slugs));

  return (
    <div className="m-page m-aaj">
      <header className="m-top">
        <button className="m-switch" onClick={() => setSwitcher(true)}>
          {a ? <Avatar deity={a.deity} size={34} ring /> : <span className="m-switch-add"><Icon name="plus" size={16} /></span>}
          <span><b>{a ? a.name : t("Add your Thakurji", "ठाकुर जी जोड़ें")}</b><em>{a ? `${a.heightIn}″ · ${DEITIES.find((d) => d.id === a.deity)?.name}` : t("for sizes that fit", "सही नाप के लिए")}</em></span>
          <Icon name="chevronDown" size={16} />
        </button>
        <div className="m-top-r">
          <Link href="/app/shop?focus=1" className="m-icon-btn" aria-label="Search"><Icon name="search" size={21} /></Link>
          <button className="m-icon-btn" aria-label="Notifications" onClick={() => setBell(true)}><Icon name="bell" size={21} /><i className="m-dot" /></button>
        </div>
      </header>

      <section className="m-hello">
        <Mandala className="m-aaj-mandala" />
        <p>{now.toLocaleDateString(s.lang === "hi" ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
        <h1>{hello}{a ? `. ${t(`${a.name}’s wardrobe is ready for winter.`, `${a.name} की सर्दियों की पोशाक तैयार है।`)}` : `. ${t("Let’s dress Thakurji.", "आइए ठाकुर जी को सजाएँ।")}`}</h1>
      </section>

      <div className="m-stories" role="list">
        {STORIES.map((st, k) => (
          <button key={st.id} role="listitem" className={"m-story" + (seen.includes(st.id) ? " seen" : "")} onClick={() => setStory(k)}>
            <span className="m-story-ring"><span className="m-story-img"><Image src={st.img} alt="" fill sizes="120px" /></span>{st.id === "consult" && <em>LIVE</em>}</span>
            <span>{st.label}</span>
          </button>
        ))}
      </div>

      <Link href={`/app/shop?c=${next.f.collection}`} className="m-fest" style={{ ["--fc" as string]: next.f.colour }}>
        <Image src={next.f.img} alt="" fill sizes="400px" className="m-fest-bg" />
        <div className="m-fest-in">
          <span className="m-fest-k">{t("Next festival", "अगला उत्सव")}</span>
          <div className="m-fest-row">
            <div><b className="m-fest-name">{next.f.name}</b><span className="deva">{next.f.hindi}</span></div>
            <div className="m-fest-count"><b>{next.i.daysLeft}</b><span>{t(next.i.daysLeft === 1 ? "day" : "days", "दिन")}</span></div>
          </div>
          <div className="m-fest-by">
            {open ? (
              <><Icon name="truck" size={16} /><span>{daysToOrder <= 1 ? <b>{daysToOrder === 0 ? t("Order today", "आज ऑर्डर करें") : t("Order by tomorrow", "कल तक ऑर्डर करें")}</b> : <b>{t(`Order in ${daysToOrder} days`, `${daysToOrder} दिन में ऑर्डर करें`)}</b>}{` · ${fmtDate(orderBy)} ${india ? "in India" : "abroad"}`}</span></>
            ) : (
              <><Icon name="calendar" size={16} /><span>{t("Too late to ship abroad. Book a made-to-order piece for the next one.", "विदेश के लिए देर हो गई।")}</span></>
            )}
          </div>
          {open && daysToOrder <= 3 && <div className="m-fest-clock"><span>{t("Order window closes in", "ऑर्डर का समय")}</span><Countdown to={new Date(orderBy.getTime() + 86_400_000 - 1000).toISOString()} compact /></div>}
          <div className="m-fest-bar"><i style={{ width: `${Math.max(6, 100 - (daysToOrder / 14) * 100)}%` }} /></div>
          <span className="m-fest-cta">{t("Shop the edit", "उत्सव संग्रह देखें")} <Icon name="arrowRight" size={16} /></span>
        </div>
      </Link>

      <section className="m-sec" data-reveal>
        <div className="m-sec-h"><h2>{t("Saptahik shringar", "साप्ताहिक श्रृंगार")}</h2><span className="m-sec-note">{t("A colour for each day", "हर दिन का रंग")}</span></div>
        <div className="m-week" role="tablist">
          {WEEK.map((d, k) => (
            <button key={d.en} role="tab" aria-selected={k === day} className={(k === day ? "on" : "") + (k === new Date().getDay() ? " today" : "")} onClick={() => setDay(k)}>
              <span>{s.lang === "hi" ? d.hi : d.en}</span>
              <i style={{ background: d.hex }} />
            </button>
          ))}
        </div>
        {pick && (
          <Link href={`/app/p/${pick.slug}`} className="m-week-card">
            <span className="m-week-img"><Image src={pick.images[0]} alt="" fill sizes="96px" /></span>
            <span className="m-week-copy">
              <em style={{ ["--c" as string]: w.hex }}>{w.colour}</em>
              <b>{pick.name}</b>
              <span>{owned.has(pick.slug) ? t("Already in the wardrobe", "पहले से अलमारी में") : t("Not in the wardrobe yet", "अभी अलमारी में नहीं")}</span>
            </span>
            <Icon name="chevronRight" size={18} />
          </Link>
        )}
        <p className="m-fine">{t("Weekday colours vary between sampradayas. Follow your own.", "रंग परंपरा के अनुसार बदलते हैं।")}</p>
      </section>

      <section className="m-sec" data-reveal>
        <div className="m-sec-h"><h2>{a ? t(`Fits ${a.name}`, `${a.name} के नाप का`) : t("Loved this week", "इस हफ़्ते पसंदीदा")}</h2><Link href="/app/shop" className="m-sec-link">{t("See all", "सभी")}</Link></div>
        <div className="m-rail">{fits.map((p) => <MCard key={p.slug} p={p} w={156} />)}</div>
      </section>

      <button className="m-consult" onClick={() => setConsult(true)}>
        <span className="m-consult-img"><Image src="/img/p/yugal-shishir-oon-set.jpg" alt="" fill sizes="80px" /></span>
        <span className="m-consult-copy"><b>{t("Ask a sevak", "सेवक से पूछें")}</b><span>{t("Free 15-minute video call for sizing and festival looks.", "नाप और उत्सव के लिए मुफ़्त वीडियो कॉल।")}</span></span>
        <span className="m-consult-go"><Icon name="video" size={20} /></span>
      </button>

      <section className="m-sec" data-reveal>
        <div className="m-sec-h"><h2>{t("Darshan from homes like yours", "आप जैसे घरों से दर्शन")}</h2><Link href="/app/darshan" className="m-sec-link">{t("Open", "खोलें")}</Link></div>
        <div className="m-masonry">
          {POSTS.slice(0, 4).map((p, k) => (
            <Link key={p.id} href={`/app/darshan#${p.id}`} className={"m-mas" + (k === 0 || k === 3 ? " tall" : "")}>
              <Image src={p.img} alt={p.caption} fill sizes="200px" />
              <span><b>{p.by}</b> · {p.place}</span>
            </Link>
          ))}
        </div>
      </section>

      <Sheet open={switcher} onClose={() => { setSwitcher(false); setAdding(false); }} title={adding ? t("Add a Thakurji", "ठाकुर जी जोड़ें") : t("Shopping for", "किनके लिए")} tall={adding}>
        {adding ? (
          <ThakurjiForm onDone={(tj) => { s.setActive(tj.id); setAdding(false); setSwitcher(false); s.notify(t(`Saved. Showing what fits ${tj.name}.`, "सहेजा गया")); }} />
        ) : (
          <div className="m-list">
            {s.thakurjis.map((tj) => (
              <button key={tj.id} className={"m-list-row" + (a?.id === tj.id ? " on" : "")} onClick={() => { s.setActive(tj.id); setSwitcher(false); }}>
                <Avatar deity={tj.deity} size={44} />
                <span><b>{tj.name}</b><em>{tj.heightIn}″ · {tj.fit}</em></span>
                {a?.id === tj.id && <Icon name="check" size={20} stroke={2.2} />}
              </button>
            ))}
            <button className="m-list-row add" onClick={() => setAdding(true)}>
              <span className="m-switch-add lg"><Icon name="plus" size={20} /></span>
              <span><b>{t("Add a Thakurji", "ठाकुर जी जोड़ें")}</b><em>{t("Laddu Gopal, Radha Krishna, Mata Rani…", "लड्डू गोपाल, राधा कृष्ण, माता रानी…")}</em></span>
            </button>
          </div>
        )}
      </Sheet>

      <Sheet open={bell} onClose={() => setBell(false)} title={t("Updates", "सूचनाएँ")}>
        <div className="m-list">
          {NOTES.map((n) => (
            <div key={n.t} className="m-list-row static">
              <span className="m-note-ico"><Icon name={n.icon} size={20} /></span>
              <span><b>{n.t}</b><em>{n.d}</em></span>
              <small>{n.when}</small>
            </div>
          ))}
        </div>
      </Sheet>

      <Sheet open={consult} onClose={() => { setConsult(false); setSlot(null); }} title={t("Ask a sevak", "सेवक से पूछें")}>
        <p className="m-sheet-p">{t("A free 15-minute video call with our team in Vrindavan. Keep your Thakurji and a ruler nearby.", "वृंदावन की हमारी टीम के साथ 15 मिनट की मुफ़्त वीडियो कॉल।")}</p>
        <p className="m-label">{t("Today", "आज")}</p>
        <div className="m-slots">
          {["11:30", "12:15", "15:00", "16:45", "18:30", "19:15"].map((x, k) => (
            <button key={x} className={slot === x ? "on" : ""} disabled={k === 0} onClick={() => setSlot(x)}>{x}</button>
          ))}
        </div>
        <button className="m-btn primary block" disabled={!slot} onClick={(e) => { burstFrom(e.currentTarget, { host: device(), count: 24, power: 9 }); setConsult(false); s.notify(t(`Booked for ${slot}. We will call on WhatsApp.`, `${slot} बजे के लिए बुक`)); setSlot(null); }}>
          <Icon name="video" size={18} /> {slot ? t(`Book ${slot}`, `${slot} बुक करें`) : t("Pick a time", "समय चुनें")}
        </button>
      </Sheet>

      {story !== null && <Stories start={story} onClose={() => setStory(null)} onSeen={(id) => setSeen((x) => (x.includes(id) ? x : [...x, id]))} onConsult={() => { setStory(null); setConsult(true); }} />}
    </div>
  );
}

function Stories({ start, onClose, onSeen, onConsult }: { start: number; onClose: () => void; onSeen: (id: string) => void; onConsult: () => void }) {
  const [i, setI] = useState(start);
  const [paused, setPaused] = useState(false);
  const st = STORIES[i];
  useEffect(() => { onSeen(st.id); }, [st.id, onSeen]);
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => (i < STORIES.length - 1 ? setI(i + 1) : onClose()), 5200);
    return () => clearTimeout(id);
  }, [i, paused, onClose]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") setI((x) => Math.min(STORIES.length - 1, x + 1)); if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1)); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="m-storyview" role="dialog" aria-label={st.title} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)}>
      <Image key={st.id} src={st.img} alt="" fill sizes="430px" className="m-storyview-img" priority />
      <div className="m-storyview-bars">{STORIES.map((x, k) => <span key={x.id}><i className={k < i ? "done" : k === i ? (paused ? "run paused" : "run") : ""} key={k === i ? st.id : undefined} /></span>)}</div>
      <div className="m-storyview-head"><span className="m-storyview-brand">R2S2</span><span>{st.label}</span><button onClick={onClose} aria-label="Close"><Icon name="close" size={22} /></button></div>
      <button className="m-storyview-prev" aria-label="Previous" onClick={() => setI(Math.max(0, i - 1))} />
      <button className="m-storyview-next" aria-label="Next" onClick={() => (i < STORIES.length - 1 ? setI(i + 1) : onClose())} />
      <div className="m-storyview-copy">
        <h3>{st.title}</h3>
        <p>{st.text}</p>
        {st.id === "consult" ? <button className="m-btn light" onClick={onConsult}>{st.cta}</button> : <Link href={st.href} className="m-btn light">{st.cta} <Icon name="arrowRight" size={16} /></Link>}
      </div>
    </div>
  );
}
