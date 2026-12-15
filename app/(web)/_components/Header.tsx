"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";
import { DEITIES, KINDS, LINES, POSHAK_LINES, deityName, type KindId } from "@/lib/catalog";
import { CURRENCIES, type Currency } from "@/lib/money";
import { SearchPanel } from "./SearchPanel";

export interface FestivalTeaser { slug: string; name: string; dateLabel: string; daysLeft: number; orderBy: string; open: boolean; img: string; collection: string }

const NAV: { label: string; href: string; mega?: "deity" | "poshak" | "shringar" | "seva" | "festivals" }[] = [
  { label: "New in", href: "/collections/new-in" },
  { label: "Bestsellers", href: "/collections/bestsellers" },
  { label: "Thakurji", href: "/collections/all", mega: "deity" },
  { label: "Poshak", href: "/collections/poshak", mega: "poshak" },
  { label: "Shringar", href: "/collections/festive-shringar", mega: "shringar" },
  { label: "Seva and puja", href: "/collections/seva", mega: "seva" },
  { label: "Festivals", href: "/festivals", mega: "festivals" },
  { label: "Gifting", href: "/collections/gifting" },
];

export function Header({ festivals }: { festivals: FestivalTeaser[] }) {
  const { count, setBagOpen, active, currency, setCurrency, wishlist, ready, user, signOut } = useStore();
  const [mega, setMega] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [tick, setTick] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [peek, setPeek] = useState(0);
  const path = usePathname();
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);

  const next = festivals[0];
  const notes = [
    next ? (next.open ? `${next.name} is on ${next.dateLabel}. Order by ${next.orderBy} for delivery in India.` : `${next.name} is on ${next.dateLabel}. Express dispatch on everything in stock.`) : "Festival edits are live.",
    "Fit Promise: if the size is wrong, we exchange it free.",
    "Shipping to 30 countries, duties paid, priced in your currency.",
  ];

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 48);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", drawer);
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setDrawer(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [drawer]);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 5000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    // close menus on route change
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMega(null); setDrawer(false); setSearch(false);
  }, [path]);

  const open = (m?: string) => { if (closeT.current) clearTimeout(closeT.current); setMega(m ?? null); };
  const close = () => { closeT.current = setTimeout(() => setMega(null), 120); };

  return (
    <>
      <div className="rh-util">
        <div className="rh-util-in">
          <div className="rh-social" aria-label="R2S2 on social media">
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="Facebook"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path fill="currentColor" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" /></svg></a>
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></a>
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="YouTube"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" /></svg></a>
          </div>
          <p className="rh-msg" role="status"><span key={tick % notes.length}>{notes[tick % notes.length]}</span></p>
          <nav className="rh-links" aria-label="Account and help">
            {ready && user ? (
              <><Link href="/my-thakurji">Hi, {user.name.split(" ")[0]}</Link><button type="button" className="rh-link-btn" onClick={signOut}>Sign out</button></>
            ) : (
              <Link href={`/login?next=${encodeURIComponent(path)}`}>Login / Signup</Link>
            )}
            <Link href="/my-thakurji#orders">Track order</Link>
            <Link href="/info/contact">WhatsApp us</Link>
            <label className="rh-cur">
              <span aria-hidden>{CURRENCIES[currency].country} ({currency})</span>
              <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} aria-label="Currency">
                {(Object.keys(CURRENCIES) as Currency[]).map((c) => <option key={c} value={c}>{CURRENCIES[c].country} ({c})</option>)}
              </select>
              <Icon name="chevronDown" size={12} />
            </label>
          </nav>
        </div>
      </div>
      <header className={"rh" + (mega ? " has-mega" : "") + (scrolled ? " scrolled" : "")} onMouseLeave={close}>
        <div className="rh-main">
          <div className="rh-l">
            <button className="rh-ico rh-burger" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)}><Icon name="menu" /></button>
            <button className="rh-ico" aria-label="Search" aria-expanded={search} onClick={() => setSearch((v) => !v)}><Icon name="search" /></button>
          </div>
          <Link href="/" className="rh-logo" aria-label="R2S2 home">
            <Mark size={72} />
          </Link>
          <div className="rh-r">
            {ready && user && <Link className="rh-ico" href="/my-thakurji" aria-label={`Your account, ${user.name}`} title={`Signed in as ${user.name}`}><Icon name="user" /></Link>}
            <Link className="rh-ico rh-hide-s" href="/my-thakurji#saved" aria-label="Saved">
              <Icon name="heart" />{ready && wishlist.length > 0 && <i key={wishlist.length} className="w-badge pop-in">{wishlist.length}</i>}
            </Link>
            <button className="rh-ico" aria-label={`Bag, ${count} items`} onClick={() => setBagOpen(true)} data-bag-target>
              <Icon name="bag" />{ready && count > 0 && <i key={count} className="w-badge pop-in">{count}</i>}
            </button>
          </div>
        </div>
        <nav className="rh-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className={"rh-nav-a" + (mega === n.mega && n.mega ? " on" : "") + (path === n.href ? " here" : "")} onMouseEnter={() => open(n.mega)} onFocus={() => open(n.mega)}>
              {n.label}
            </Link>
          ))}
          <Link href="/my-thakurji" className={"rh-nav-a" + (path.startsWith("/my-thakurji") ? " here" : "")} onMouseEnter={() => open()} onFocus={() => open()}>
            My Thakurji{ready && active ? <span className="rh-nav-h">{active.heightIn}″</span> : null}
          </Link>
        </nav>
        {mega && (
          <div className="w-mega" onMouseEnter={() => open(mega)} onMouseLeave={close}>
            {mega === "deity" && (
              <div className="w-mega-in mega-deity">
                {DEITIES.map((d) => (
                  <Link key={d.id} href={`/collections/${d.id}`} className="md-item">
                    <span className="md-arch"><Image src={d.img} alt="" fill sizes="140px" /></span>
                    <b>{d.name}</b><span className="deva">{d.hindi}</span>
                  </Link>
                ))}
                <Link href="/size-guide" className="md-help"><Icon name="ruler" /> <span><b>Not sure of the size?</b> Measure base to head, crown excluded. Two minutes.</span></Link>
              </div>
            )}
            {mega === "poshak" && (
              <div className="w-mega-in mega-cols">
                <div><h4>By line</h4>{POSHAK_LINES.map((l) => <Link key={l} href={`/collections/${l}`}>{LINES[l].name} · {LINES[l].en.toLowerCase()}</Link>)}<Link href="/collections/matching">Mandir matching sets</Link></div>
                <div><h4>By Thakurji</h4>{DEITIES.map((d) => <Link key={d.id} href={`/collections/${d.id}`}>{d.name}</Link>)}</div>
                <div><h4>By occasion</h4><Link href="/collections/winter">Winter wardrobe</Link><Link href="/collections/basant">Basant Panchami</Link><Link href="/collections/janmashtami">Janmashtami</Link><Link href="/collections/navratri">Navratri</Link><Link href="/collections/diwali">Diwali</Link></div>
                <Link href="/collections/winter" className="mega-feature"><Image src="/img/p/kambal-oon-poshak.jpg" alt="" fill sizes="320px" /><span><em>Winter</em>Wool, velvet and razai <Icon name="arrowRight" size={16} /></span></Link>
              </div>
            )}
            {mega === "shringar" && (
              <div className="w-mega-in mega-cols">
                <div><h4>Jewellery</h4>{(Object.keys(KINDS) as KindId[]).map((k) => <Link key={k} href={`/collections/${k}`}>{KINDS[k]}</Link>)}</div>
                <div><h4>Mukut and bansuri</h4><Link href="/products/mor-pankh-kundan-mukut">Mor mukut</Link><Link href="/products/devi-temple-mukut">Temple mukut</Link><Link href="/products/pagdi-kalangi-set">Pagdi and kalangi</Link><Link href="/products/mor-chandrika">Mor chandrika</Link><Link href="/collections/bansuri">Bansuri</Link></div>
                <div><h4>Our material rules</h4><p className="mega-p">Plating, stones and metal are listed piece by piece. Peacock feathers are naturally shed, never plucked. Nothing is leather.</p></div>
                <Link href="/collections/festive-shringar" className="mega-feature"><Image src="/img/p/solah-shringar-peti.jpg" alt="" fill sizes="320px" /><span><em>Shringar</em>Festive special shringar <Icon name="arrowRight" size={16} /></span></Link>
              </div>
            )}
            {mega === "seva" && (
              <div className="w-mega-in mega-cols">
                <div><h4>Shayan and seva</h4><Link href="/products/shishir-razai-set">Winter razai set</Link><Link href="/products/grishma-shayan-set">Summer bed set</Link><Link href="/products/makhmal-aasan">Aasan</Link><Link href="/products/zari-chhatra">Chhatra</Link></div>
                <div><h4>Puja and decor</h4><Link href="/products/gota-toran">Toran</Link><Link href="/products/brass-deepak-jodi">Deepak</Link><Link href="/products/kundan-latkan-jodi">Latkan</Link><Link href="/products/gulab-attar">Attar</Link></div>
                <div><h4>Potli and shagun</h4><Link href="/products/zari-potli-set">Brocade potli</Link><Link href="/products/shagun-lifafa-set">Shagun lifafa</Link><Link href="/collections/gifting">All gifting</Link></div>
                <Link href="/collections/seva" className="mega-feature"><Image src="/img/p/shishir-razai-set.jpg" alt="" fill sizes="320px" /><span><em>Seva</em>Shayan for the cold nights <Icon name="arrowRight" size={16} /></span></Link>
              </div>
            )}
            {mega === "festivals" && (
              <div className="w-mega-in mega-fest">
                {festivals.slice(0, 4).map((f) => (
                  <Link key={f.slug} href={`/collections/${f.collection}`} className="mf-item">
                    <span className="mf-img"><Image src={f.img} alt="" fill sizes="240px" /></span>
                    <span className="mf-when">{f.dateLabel} · in {f.daysLeft} days</span>
                    <b>{f.name}</b>
                    <span className={"mf-by" + (f.open ? "" : " late")}>{f.open ? `Order by ${f.orderBy} in India` : "Express dispatch only"}</span>
                  </Link>
                ))}
                <Link href="/festivals" className="md-help"><Icon name="calendar" /> <span><b>The whole year</b> Every festival with order-by dates for India and abroad.</span></Link>
              </div>
            )}
          </div>
        )}
        {search && <SearchPanel onClose={() => setSearch(false)} />}
      </header>
      <Link href="/collections/new-in" className="rh-offer">
        <span>Free shipping {currency === "INR" ? "across India" : `to ${CURRENCIES[currency].country}`} above {new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 0 }).format(CURRENCIES[currency].freeShip)}</span>
        <i aria-hidden>·</i><span className="rh-offer-2">Fit Promise on every size</span><i aria-hidden>·</i><u>Shop new in</u>
      </Link>

      <div className={"fm" + (drawer ? " open" : "")} aria-hidden={!drawer} inert={!drawer} role="dialog" aria-label="Menu" aria-modal="true">
        <span className="fm-bloom" />
        <div className="fmenu-top">
          <Mark size={56} />
          <button className="fm-close" aria-label="Close menu" onClick={() => setDrawer(false)} tabIndex={drawer ? 0 : -1}><span>Close</span><Icon name="close" /></button>
        </div>
        <div className="fm-body">
          <nav className="fm-main" aria-label="Shop by Thakurji">
            <p className="fm-h">Shop by Thakurji</p>
            {DEITIES.map((d, k) => (
              <Link key={d.id} href={`/collections/${d.id}`} className={"fm-a" + (peek === k ? " on" : "")} style={{ ["--k" as string]: k }}
                onMouseEnter={() => setPeek(k)} onFocus={() => setPeek(k)} tabIndex={drawer ? 0 : -1}>
                <span className="fm-a-n">{String(k + 1).padStart(2, "0")}</span>{d.name}<span className="fm-a-hi deva">{d.hindi}</span>
              </Link>
            ))}
          </nav>
          <div className="fm-peek" aria-hidden>
            {DEITIES.map((d, k) => <span key={d.id} className={"fm-img" + (peek === k ? " on" : "")}><Image src={d.img} alt="" fill sizes="30vw" /></span>)}
            <span className="fm-peek-cap">{DEITIES[peek]?.note}</span>
          </div>
          <div className="fm-side">
            <p className="fm-h">Browse</p>
            {[...NAV.filter((n) => n.label !== "Thakurji"), { label: "Mandir matching sets", href: "/collections/matching" }, { label: "Jewellery", href: "/collections/jewellery" }].map((n, k) => <Link key={n.label} href={n.href} className="fm-s" style={{ ["--k" as string]: k + 3 }} tabIndex={drawer ? 0 : -1}>{n.label}</Link>)}
            <p className="fm-h">Yours</p>
            {ready && user
              ? <button type="button" className="fm-s" onClick={signOut} tabIndex={drawer ? 0 : -1}>Signed in as {user.name} · Sign out</button>
              : <Link href="/login" className="fm-s" tabIndex={drawer ? 0 : -1}>Login / Signup</Link>}
            <Link href="/size-guide" className="fm-s" tabIndex={drawer ? 0 : -1}><Icon name="ruler" size={16} /> Measure your Thakurji</Link>
            <Link href="/my-thakurji" className="fm-s" tabIndex={drawer ? 0 : -1}>My Thakurji{active ? ` · ${active.name}, ${active.heightIn}″` : ""}</Link>
            <Link href="/my-thakurji#saved" className="fm-s" tabIndex={drawer ? 0 : -1}>Saved</Link>
            <Link href="/app" className="fm-s" tabIndex={drawer ? 0 : -1}>Open the app</Link>
            <p className="fm-h">R2S2</p>
            <Link href="/our-story" className="fm-s" tabIndex={drawer ? 0 : -1}>Our story</Link>
            <Link href="/info/faq" className="fm-s" tabIndex={drawer ? 0 : -1}>Help and FAQs</Link>
            <Link href="/info/contact" className="fm-s" tabIndex={drawer ? 0 : -1}>Contact us</Link>
            <label className="fm-cur">Currency
              <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} tabIndex={drawer ? 0 : -1}>
                {(Object.keys(CURRENCIES) as Currency[]).map((c) => <option key={c} value={c}>{CURRENCIES[c].country} · {c}</option>)}
              </select>
            </label>
            <p className="fm-foot">{active ? `Dressing ${active.name}, ${deityName(active.deity)}, ${active.heightIn}″` : "Add your Thakurji to see only what fits."}</p>
          </div>
        </div>
      </div>
    </>
  );
}
