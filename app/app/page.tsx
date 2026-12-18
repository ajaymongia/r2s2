"use client";
import { useRouter } from "next/navigation";
import { burstFrom } from "@/components/motion/petals";
import { Countdown } from "@/components/motion/Motion";
import { Mark } from "@/components/Logo";
import { money } from "@/lib/money";
import { AppBanners } from "./_components/AppBanners";
import { AddressPicker, addrShort } from "./_components/Address";
import { PromoRail, type Promo } from "./_components/PromoRail";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { DEITIES, LINES, LINE_IMG, POSHAK_LINES, PRODUCTS, bySlug, type LineId, type Product } from "@/lib/catalog";
import { FESTIVALS, festivalInfo, fmtDate } from "@/lib/festivals";
import { Avatar, MCard, Sheet, ThakurjiForm, fitsThakurji, useT, device } from "./_components/ui";

/* Weekday colours as many homes follow them. Sampradayas differ, so this is a suggestion. */
const WEEK = [
  { en: "Sun", hi: "रवि", colour: "Gulabi", hiColour: "गुलाबी", hex: "#D45C86", seated: "gota-phool-poshak", standing: "kishori-lehenga", devi: "devi-chanderi-lehenga" },
  { en: "Mon", hi: "सोम", colour: "Shwet", hiColour: "श्वेत", hex: "#EFE8D8", seated: "rajkumar-zardozi-poshak", standing: "yugal-rajsi-tissue-set", devi: "devi-chanderi-lehenga" },
  { en: "Tue", hi: "मंगल", colour: "Laal", hiColour: "लाल", hex: "#B0192B", seated: "gota-phool-poshak", standing: "yugal-makhmal-set", devi: "devi-banarasi-tissue-lehenga" },
  { en: "Wed", hi: "बुध", colour: "Hara", hiColour: "हरा", hex: "#3E7D3A", seated: "makhmal-moti-poshak", standing: "yugal-shishir-oon-set", devi: "gota-lehenga-patka" },
  { en: "Thu", hi: "गुरु", colour: "Peela", hiColour: "पीला", hex: "#E2B33B", seated: "kambal-oon-poshak", standing: "shyam-dhoti-patka", devi: "devi-banarasi-tissue-lehenga" },
  { en: "Fri", hi: "शुक्र", colour: "Aasmani", hiColour: "आसमानी", hex: "#7FA7D3", seated: "grishma-mulmul-jhabla", standing: "yugal-grishma-cotton-set", devi: "devi-makhmal-poshak" },
  { en: "Sat", hi: "शनि", colour: "Neela", hiColour: "नीला", hex: "#1D2C5E", seated: "grishma-mulmul-jhabla", standing: "yugal-grishma-cotton-set", devi: "devi-makhmal-poshak" },
] as const;

const STORIES = [
  { id: "aaj", label: "Aaj", img: "/img/p/kambal-oon-poshak.jpg", title: "Today’s shringar", text: "Hand-knitted wool and a drop of chandan ittar for a cold morning in Vrindavan.", href: "/app/p/kambal-oon-poshak", cta: "Shop this look" },
  { id: "gita", label: "Gita Jayanti", img: "/img/p/shyam-dhoti-patka.jpg", title: "Gita Jayanti, 20 Dec", text: "Pitambar poshak and gulab ittar. Order by 15 December for delivery in India.", href: "/app/shop?c=festive", cta: "See the edit" },
  { id: "new", label: "New", img: "/img/p/makhmal-moti-poshak.jpg", title: "Winter is here", text: "Wool and velvet poshak, sized in inches for every Thakurji.", href: "/app/shop?c=winter", cta: "Shop winter" },
  { id: "karigar", label: "Karigar", img: "/img/cr-karigar-hindu.jpg", title: "Meet Govind ji", text: "Third-generation zardozi in Vrindavan. Every Utsav poshak passes through his frame.", href: "/app/darshan", cta: "Watch him work" },
  { id: "consult", label: "Live", img: "/img/p/yugal-shishir-oon-set.jpg", title: "Ask a sevak", text: "Unsure of a size or a festival look? A 15-minute video call with our Vrindavan team, free.", href: "/app?consult=1", cta: "Book a call" },
];

/** True for pale swatches that need a dark tick. */
const light = (hex: string) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 170; };

/* "What's on your mind?": every line and every Thakurji, two rows that scroll sideways */
const HOME_CATS = [
  { id: "poshak", name: "All poshak", hindi: "सब पोशाक", img: "/img/p/gota-phool-poshak.jpg" },
  ...POSHAK_LINES.map((l) => ({ id: l, name: LINES[l].name, hindi: LINES[l].hindi, img: `/img/p/${LINE_IMG[l]}.jpg` })),
  { id: "ittar", name: "Ittar", hindi: "इत्र", img: "/img/p/gulab-ittar.jpg" },
  ...DEITIES.map((d) => ({ id: d.id, name: d.name, hindi: d.hindi, img: d.img })),
];

/* Offer banners: only what the store really promises, no invented discounts */
const PROMOS_A: Promo[] = [
  { id: "ship", eyebrow: "Across India", title: "Free delivery above ₹999", text: "In-stock pieces arrive in 2–4 days", cta: "Shop now", href: "/app/shop?c=bestsellers", img: "/img/p/gota-phool-poshak.jpg", bg: "#1C7C73" },
  { id: "gift", eyebrow: "Festival edit", title: "Ittar Chaukdi gift set", text: "Four Kannauj ittars in one box, ₹1,150", cta: "Gift it", href: "/app/p/ittar-chaukdi-gift-set", img: "/img/p/ittar-chaukdi-gift-set.jpg", bg: "#8C2F4B" },
  { id: "winter", eyebrow: "Winter wardrobe", title: "Wool and velvet poshak", text: "With a mulmul layer so velvet never touches the murti", cta: "Shop winter", href: "/app/shop?c=winter", img: "/img/p/kambal-oon-poshak.jpg", bg: "#22365C" },
  { id: "fit", eyebrow: "The Fit Promise", title: "Free exchange in 10 days", text: "Sized in inches; wrong size, we send the new one first", cta: "Find a size", href: "/app/thakurji", img: "/img/p/makhmal-moti-poshak.jpg", bg: "#B4591A" },
];
const PROMOS_B: Promo[] = [
  { id: "devi", eyebrow: "For Mata Rani", title: "Lehenga, choli and chunari", text: "Banarasi tissue, makhmal and chanderi", cta: "Shop Devi poshak", href: "/app/shop?c=devi", img: "/img/p/devi-banarasi-tissue-lehenga.jpg", bg: "#9E1B2A" },
  { id: "yugal", eyebrow: "For Radha Krishna", title: "Matching yugal sets", text: "One cloth, two sizes, made as a pair", cta: "Shop yugal sets", href: "/app/shop?c=radha-krishna", img: "/img/p/yugal-rajsi-tissue-set.jpg", bg: "#5B3A87" },
  { id: "ittar", eyebrow: "Temple ittar", title: "Gulab, chandan, mogra", text: "Alcohol-free, distilled in Kannauj", cta: "Shop ittar", href: "/app/shop?c=ittar", img: "/img/p/gulab-ittar.jpg", bg: "#2F5D3A" },
];

const NOTES = [
  { icon: "calendar", t: "Gita Jayanti order-by is tomorrow", d: "Order by 15 Dec for delivery in India.", when: "now" },
  { icon: "video", t: "Your dispatch videos arrive on WhatsApp", d: "We film every piece as it is packed.", when: "2h" },
  { icon: "leaf", t: "Time for winter layers", d: "Night temperatures in your city fall below 12° this week.", when: "1d" },
];

export default function Aaj() {
  const s = useStore();
  const router = useRouter();
  const t = useT();
  const [switcher, setSwitcher] = useState(false);
  const [addrOpen, setAddrOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const [story, setStory] = useState<number | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const [bell, setBell] = useState(false);
  const [consult, setConsult] = useState(false);
  const [slot, setSlot] = useState<string | null>(null);
  const [day, setDay] = useState(new Date().getDay());

  useEffect(() => { if (new URLSearchParams(location.search).get("consult")) setConsult(true); }, []);

  const now = new Date();
  const a = s.active;
  const next = FESTIVALS.map((f) => ({ f, i: festivalInfo(f) })).find((x) => x.i.daysLeft >= 0)!;
  const india = s.currency === "INR";
  const orderBy = india ? next.i.orderIndia : next.i.orderAbroad;
  const open = india ? next.i.indiaOpen : next.i.abroadOpen;
  const daysToOrder = Math.round((orderBy.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86_400_000);

  const fits = useMemo(() => (a ? PRODUCTS.filter((p) => fitsThakurji(p, a)) : PRODUCTS.filter((p) => p.badge === "New")).slice(0, 8), [a]);
  const best = useMemo(() => PRODUCTS.filter((p) => p.badge === "Bestseller").slice(0, 4), []);
  const w = WEEK[day];
  const pick: Product | undefined = bySlug(a ? w[a.fit] : w.seated);
  const owned = new Set(s.orders.flatMap((o) => o.slugs));

  return (
    <div className="m-page m-aaj hm">
      {/* ---------- teal header: who you shop for, then search that stays ---------- */}
      <header className="hm-head">
        <div className="hm-row">
          <button className="hm-addr" onClick={() => (s.user ? setAddrOpen(true) : router.push("/app/login?next=/app"))} aria-label={t("Change delivery address", "डिलीवरी का पता बदलें")}>
            <span className="hm-addr-pin"><Icon name="pin" size={20} stroke={2} /></span>
            <span className="hm-addr-txt">
              <b>{s.address ? s.address.kind : t("Add delivery address", "डिलीवरी का पता जोड़ें")}<Icon name="chevronDown" size={15} stroke={2.4} /></b>
              <em>{s.address ? addrShort(s.address) : s.user ? t("So we can show delivery dates", "ताकि डिलीवरी की तारीख दिखे") : t("Sign in to save where we deliver", "पता सहेजने के लिए साइन इन करें")}</em>
            </span>
          </button>
          <button className="hm-ico" aria-label="Notifications" onClick={() => setBell(true)}><Icon name="bell" size={22} /><i className="hm-dot" /></button>
          <Link href="/app/account" className="hm-me" aria-label={t("Account", "खाता")}>{s.user ? s.user.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase() : <Icon name="user" size={20} />}</Link>
        </div>
      </header>
      <div className="hm-search-wrap">
        <Link href="/app/shop?focus=1" className="hm-search">
          <Icon name="search" size={19} />
          <span>{t("Search poshak and ittar", "पोशाक और इत्र खोजें")}</span>
          <span className="hm-search-cam" aria-hidden><Icon name="camera" size={19} /></span>
        </Link>
      </div>

      {/* ---------- categories ---------- */}
      <h2 className="hm-mind">{s.user ? t(`${s.user.name.split(" ")[0]}, what are you looking for?`, `${s.user.name.split(" ")[0]}, आज क्या देखें?`) : t("What are you looking for?", "आज क्या देखें?")}</h2>
      <nav className="hm-cats two" aria-label={t("Categories", "श्रेणियाँ")}>
        {HOME_CATS.map((c) => (
          <Link key={c.id} href={`/app/shop?c=${c.id}`} className="hm-cat">
            <span className="hm-cat-img"><Image src={c.img} alt="" fill sizes="128px" /></span>
            <span>{s.lang === "hi" ? c.hindi : c.name}</span>
          </Link>
        ))}
      </nav>

      {/* ---------- banners ---------- */}
      <AppBanners />

      {/* ---------- promises ---------- */}
      <ul className="hm-trust">
        <li><span className="hm-trust-ico"><Icon name="ruler" size={20} /></span><b>{t("Fit Promise", "सही नाप")}</b><em>{t("Sized in inches, free exchange", "इंच में नाप, मुफ़्त बदलाव")}</em></li>
        <li><span className="hm-trust-ico"><Icon name="hand" size={20} /></span><b>{t("Handmade", "हस्तनिर्मित")}</b><em>{t("By karigars in Vrindavan", "वृंदावन के कारीगर")}</em></li>
        <li><span className="hm-trust-ico"><Icon name="truck" size={20} /></span><b>{t("Free delivery", "मुफ़्त डिलीवरी")}</b><em>{t(`On orders above ${money(999, s.currency)}`, `${money(999, s.currency)} से ऊपर`)}</em></li>
      </ul>

      {/* ---------- stories ---------- */}
      <section className="hm-sec">
        <div className="m-stories" role="list">
          {STORIES.map((st, k) => (
            <button key={st.id} role="listitem" className={"m-story" + (seen.includes(st.id) ? " seen" : "")} onClick={() => setStory(k)}>
              <span className="m-story-ring"><span className="m-story-img"><Image src={st.img} alt="" fill sizes="120px" /></span>{st.id === "consult" && <em>LIVE</em>}</span>
              <span>{st.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ---------- next festival ---------- */}
      <section className="hm-sec">
        <Link href={`/app/shop?c=${next.f.collection}`} className="hm-fest" style={{ ["--fc" as string]: next.f.colour }}>
          <span className="hm-fest-img"><Image src={next.f.img} alt="" fill sizes="120px" /></span>
          <span className="hm-fest-copy">
            <em>{t("Next festival", "अगला उत्सव")}</em>
            <b>{next.f.name} <span className="deva">{next.f.hindi}</span></b>
            <span className="hm-fest-by">
              {open ? <>{daysToOrder <= 1 ? (daysToOrder === 0 ? t("Order today", "आज ऑर्डर करें") : t("Order by tomorrow", "कल तक ऑर्डर करें")) : t(`Order within ${daysToOrder} days`, `${daysToOrder} दिन में ऑर्डर करें`)}<small>{` · ${fmtDate(orderBy)} ${india ? "in India" : "abroad"}`}</small></> : t("Too late to ship abroad", "विदेश के लिए देर हो गई")}
            </span>
          </span>
          <span className="hm-fest-days"><b>{next.i.daysLeft}</b><span>{t(next.i.daysLeft === 1 ? "day" : "days", "दिन")}</span></span>
        </Link>
        {open && daysToOrder <= 3 && <div className="hm-fest-clock"><span>{t("Order window closes in", "ऑर्डर का समय")}</span><Countdown to={new Date(orderBy.getTime() + 86_400_000 - 1000).toISOString()} compact /></div>}
      </section>

      {/* ---------- offers ---------- */}
      <section className="hm-sec hm-promo"><div className="hm-h"><div><h2>{t("Offers and edits", "ऑफ़र और खास")}</h2></div></div>
        <PromoRail items={PROMOS_A} label={t("Offers", "ऑफ़र")} /></section>

      {/* ---------- bestsellers grid ---------- */}
      <section className="hm-sec hm-best">
        <div className="hm-h"><div><h2>{t("Bestsellers", "सबसे ज़्यादा पसंद")}</h2><p>{t("Ordered again and again", "बार-बार मँगाए गए")}</p></div><Link href="/app/shop?c=bestsellers" className="hm-go" aria-label={t("See all bestsellers", "सभी देखें")}><Icon name="arrowRight" size={18} /></Link></div>
        <div className="hm-grid">
          {best.map((p) => (
            <Link key={p.slug} href={`/app/p/${p.slug}`} className="hm-tile">
              <span className="hm-tile-img"><Image src={p.images[0]} alt="" fill sizes="180px" /></span>
              <b>{p.name}</b>
              <span className="hm-tile-row"><span className="hm-price">{money(p.price, s.currency)}</span><span className="hm-rate">{p.rating.toFixed(1)}<Icon name="star" size={10} fill="currentColor" stroke={0} /></span></span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- fits / loved ---------- */}
      <section className="hm-sec">
        <div className="hm-h"><div><h2>{a ? t(`Fits ${a.name}`, `${a.name} के नाप का`) : t("New this season", "इस मौसम में नया")}</h2><p>{a ? t(`Sized for ${a.heightIn}″, base to head`, `${a.heightIn}″ के लिए`) : t("Just arrived from the karigars", "कारीगरों से अभी आए")}</p></div><Link href="/app/shop" className="hm-link">{t("View all", "सभी")}</Link></div>
        <button className="hm-for-pill" onClick={() => setSwitcher(true)}>
          <Icon name="ruler" size={15} />
          <span>{a ? <>{t("Sizing for", "नाप")} <b>{a.name} · {a.heightIn}″</b></> : <b>{t("Add your Thakurji’s height to see what fits", "ठाकुर जी की ऊँचाई जोड़ें")}</b>}</span>
          <Icon name="chevronDown" size={14} stroke={2.2} />
        </button>
        <div className="m-rail">{fits.map((p) => <MCard key={p.slug} p={p} w={150} />)}</div>
      </section>

      {/* ---------- a rail for every line ---------- */}
      {LINE_RAILS.slice(0, 2).map((r) => <LineRail key={r.line} {...r} />)}
      <section className="hm-sec hm-promo"><div className="hm-h"><div><h2>{t("For every Thakurji", "हर ठाकुर जी के लिए")}</h2></div></div>
        <PromoRail items={PROMOS_B} label={t("Collections", "संग्रह")} hold={4600} /></section>
      {LINE_RAILS.slice(2).map((r) => <LineRail key={r.line} {...r} />)}

      {/* ---------- shop by Thakurji ---------- */}
      <section className="hm-sec">
        <div className="hm-h"><div><h2>{t("Shop by Thakurji", "ठाकुर जी के अनुसार")}</h2><p>{t("Every size, from 1″ to 26″", "हर नाप में")}</p></div></div>
        <div className="hm-deities">
          {DEITIES.filter((d) => d.fit !== "free").slice(0, 6).map((d) => (
            <Link key={d.id} href={`/app/shop?c=${d.id}`} className="hm-deity">
              <span className="hm-deity-img"><Image src={d.img} alt="" fill sizes="140px" /></span>
              <b>{s.lang === "hi" ? d.hindi : d.name}</b>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- weekly colours ---------- */}
      <section className="hm-sec wk">
        <div className="hm-h"><div><h2>{t("Saptahik poshak", "साप्ताहिक पोशाक")}</h2><p>{t("A colour for each day of the week", "सप्ताह के हर दिन का रंग")}</p></div></div>
        <div className="wk-days" role="tablist" aria-label={t("Day of the week", "दिन")}>
          {WEEK.map((d, k) => {
            const isToday = k === new Date().getDay();
            return (
              <button key={d.en} role="tab" aria-selected={k === day} aria-label={`${d.en}, ${d.colour}`} className={"wk-day" + (k === day ? " on" : "")} onClick={() => setDay(k)} style={{ ["--c" as string]: d.hex }}>
                <span className="wk-name">{isToday ? t("Today", "आज") : s.lang === "hi" ? d.hi : d.en}</span>
                <span className={"wk-sw" + (light(d.hex) ? " lt" : "")}>{k === day && <Icon name="check" size={14} stroke={2.6} />}</span>
              </button>
            );
          })}
        </div>
        {pick && (
          <div className="wk-card" style={{ ["--c" as string]: w.hex }}>
            <Link href={`/app/p/${pick.slug}`} className="wk-img"><Image src={pick.images[0]} alt={pick.name} fill sizes="140px" /></Link>
            <div className="wk-copy">
              <span className="wk-tag"><i />{w.colour} <span className="deva">{w.hiColour}</span></span>
              <b>{pick.name}</b>
              <span className="wk-price">{money(pick.price, s.currency)}</span>
              <span className="wk-own">{owned.has(pick.slug) ? <><Icon name="check" size={12} stroke={2.6} />{t("In your wardrobe", "आपकी अलमारी में")}</> : t(`Suggested for ${s.lang === "hi" ? w.hi : w.en}`, "सुझाव")}</span>
              <Link href={`/app/p/${pick.slug}`} className="wk-go">{owned.has(pick.slug) ? t("View", "देखें") : t("Shop the look", "देखें")}<Icon name="arrowRight" size={14} /></Link>
            </div>
          </div>
        )}
        <p className="wk-fine">{t("Weekday colours differ between sampradayas. Follow your own.", "रंग परंपरा के अनुसार बदलते हैं।")}</p>
      </section>

      {/* ---------- consult ---------- */}
      <section className="hm-sec">
        <button className="hm-consult" onClick={() => setConsult(true)}>
          <span className="hm-consult-ico"><Icon name="video" size={22} /></span>
          <span className="hm-consult-copy"><b>{t("Ask a sevak", "सेवक से पूछें")}</b><span>{t("Free 15-minute video call for sizing and festival looks", "नाप और उत्सव के लिए मुफ़्त वीडियो कॉल")}</span></span>
          <span className="hm-consult-cta">{t("Book", "बुक")}</span>
        </button>
      </section>

      <footer className="hm-foot">
        <Mark size={56} />
        <p className="deva">राधा राधा श्याम श्याम</p>
        <span>{t("Poshak and ittar, made by hand", "हाथ से बनी पोशाक और इत्र")}</span>
      </footer>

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

      <Sheet open={addrOpen} onClose={() => setAddrOpen(false)} title={t("Deliver to", "कहाँ डिलीवर करें")} tall>
        {addrOpen && <AddressPicker onPicked={() => setAddrOpen(false)} />}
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

const LINE_RAILS: { line: LineId; sub: [string, string] }[] = [
  { line: "designer", sub: ["Gota-patti and zardozi for every day", "रोज़ के लिए गोटा-पत्ती"] },
  { line: "luxe", sub: ["Banarasi tissue and pearl work for festivals", "उत्सव के लिए बनारसी"] },
  { line: "woollen", sub: ["Hand-knitted for cold mornings", "ठंडी सुबह के लिए ऊनी"] },
  { line: "velvet", sub: ["Makhmal with a mulmul lining", "मलमल अस्तर के साथ मखमल"] },
  { line: "summer", sub: ["Cotton and mulmul for the heat", "गर्मी के लिए सूती और मलमल"] },
  { line: "ittar", sub: ["Alcohol-free temple ittar from Kannauj", "कन्नौज का इत्र"] },
];

function LineRail({ line, sub }: { line: LineId; sub: [string, string] }) {
  const s = useStore();
  const t = useT();
  const items = PRODUCTS.filter((p) => p.line === line);
  if (!items.length) return null;
  return (
    <section className="hm-sec">
      <div className="hm-h">
        <div><h2>{s.lang === "hi" ? LINES[line].hindi : line === "ittar" ? "Ittar" : `${LINES[line].name} poshak`}</h2><p>{t(sub[0], sub[1])}</p></div>
        <Link href={`/app/shop?c=${line}`} className="hm-go" aria-label={t(`See all ${LINES[line].name}`, "सभी देखें")}><Icon name="arrowRight" size={18} /></Link>
      </div>
      <div className="m-rail">{items.map((p) => <MCard key={p.slug} p={p} w={150} />)}</div>
    </section>
  );
}
