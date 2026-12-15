"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { Mark, Wordmark } from "@/components/Logo";
import { DEITIES, deityName } from "@/lib/catalog";
import { CURRENCIES, type Currency } from "@/lib/money";
import { SearchPanel } from "./SearchPanel";

export interface FestivalTeaser { slug: string; name: string; dateLabel: string; daysLeft: number; orderBy: string; open: boolean; img: string; collection: string }

const NAV: { label: string; href: string; mega?: "deity" | "poshak" | "shringar" | "festivals" }[] = [
  { label: "Shop by Thakurji", href: "/collections/all", mega: "deity" },
  { label: "Poshak", href: "/collections/poshak", mega: "poshak" },
  { label: "Yugal sets", href: "/collections/yugal" },
  { label: "Mukut and shringar", href: "/collections/mukut", mega: "shringar" },
  { label: "Seva", href: "/collections/seva" },
  { label: "Festival edits", href: "/festivals", mega: "festivals" },
  { label: "Gifting", href: "/collections/gifting" },
];

export function Header({ festivals }: { festivals: FestivalTeaser[] }) {
  const { count, setBagOpen, active, currency, setCurrency, wishlist, ready } = useStore();
  const [mega, setMega] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [tick, setTick] = useState(0);
  const path = usePathname();
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);

  const next = festivals[0];
  const notes = [
    next ? (next.open ? `${next.name} is on ${next.dateLabel}. Order by ${next.orderBy} for delivery in India.` : `${next.name} is on ${next.dateLabel}. Express dispatch on everything in stock.`) : "Festival edits are live.",
    "Fit Promise: if the size is wrong, we exchange it free.",
    "Shipping to 30 countries, duties paid, priced in your currency.",
  ];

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
      <div className="w-note" role="status">
        <div className="w-note-in">
          <span key={tick % notes.length} className="w-note-msg">{notes[tick % notes.length]}</span>
          <Link href="/app" className="w-note-app">Get the app <Icon name="arrowRight" size={14} /></Link>
        </div>
      </div>
      <header className={"w-head" + (mega ? " has-mega" : "")} onMouseLeave={close}>
        <div className="w-bar">
          <div className="w-bar-l">
            <button className="w-ico w-burger" aria-label="Menu" onClick={() => setDrawer(true)}><Icon name="menu" /></button>
            <label className="w-cur">
              <Icon name="globe" size={16} />
              <span className="sr">Currency</span>
              <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
                {(Object.keys(CURRENCIES) as Currency[]).map((c) => (
                  <option key={c} value={c}>{CURRENCIES[c].country} · {c}</option>
                ))}
              </select>
              <Icon name="chevronDown" size={14} />
            </label>
            <Link href="/my-thakurji" className="w-tj">
              <span className="w-tj-dot" />
              {ready && active ? <>{active.name} · {active.heightIn}″</> : <>Add your Thakurji</>}
            </Link>
          </div>
          <Link href="/" className="w-logo" aria-label="R2S2 home">
            <Mark size={30} color="var(--kumkum)" bg="var(--ivory)" />
            <Wordmark />
          </Link>
          <div className="w-bar-r">
            <button className="w-ico" aria-label="Search" onClick={() => setSearch((v) => !v)}><Icon name="search" /></button>
            <Link className="w-ico hide-s" href="/my-thakurji" aria-label="My Thakurji"><Icon name="user" /></Link>
            <Link className="w-ico hide-s" href="/my-thakurji#saved" aria-label="Saved">
              <Icon name="heart" />{ready && wishlist.length > 0 && <i key={wishlist.length} className="w-badge pop-in">{wishlist.length}</i>}
            </Link>
            <button className="w-ico" aria-label={`Bag, ${count} items`} onClick={() => setBagOpen(true)} data-bag-target>
              <Icon name="bag" />{ready && count > 0 && <i key={count} className="w-badge pop-in">{count}</i>}
            </button>
          </div>
        </div>
        <nav className="w-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className={"w-nav-a" + (mega === n.mega && n.mega ? " on" : "")} onMouseEnter={() => open(n.mega)} onFocus={() => open(n.mega)}>
              {n.label}
            </Link>
          ))}
          <Link href="/size-guide" className="w-nav-a w-nav-measure" onMouseEnter={() => open()}><Icon name="ruler" size={16} /> Measure your Thakurji</Link>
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
                <div><h4>By line</h4><Link href="/collections/nitya">Nitya · daily seva</Link><Link href="/collections/festive">Utsav · festival couture</Link><Link href="/collections/winter">Ritu · Shishir winter</Link><Link href="/collections/shayan">Shayan · night and rest</Link><Link href="/collections/devi">Devi · for Mata Rani</Link></div>
                <div><h4>By occasion</h4><Link href="/collections/basant">Basant Panchami</Link><Link href="/collections/holi">Holi and Phool Bangla</Link><Link href="/collections/janmashtami">Janmashtami</Link><Link href="/collections/navratri">Navratri</Link><Link href="/collections/diwali">Diwali and Annakut</Link></div>
                <div><h4>By Thakurji</h4>{DEITIES.slice(0, 6).map((d) => <Link key={d.id} href={`/collections/${d.id}`}>{d.name}</Link>)}</div>
                <Link href="/collections/winter" className="mega-feature"><Image src="/img/lg-red-3.jpg" alt="" fill sizes="320px" /><span><em>Ritu</em>The winter wardrobe <Icon name="arrowRight" size={16} /></span></Link>
              </div>
            )}
            {mega === "shringar" && (
              <div className="w-mega-in mega-cols">
                <div><h4>Mukut</h4><Link href="/products/mor-mukut-kundan">Mor mukut</Link><Link href="/products/yugal-mukut-swarna">Yugal mukut pair</Link><Link href="/products/chandi-mor-mukut">Silver 925 mukut</Link><Link href="/collections/mukut">All mukut</Link></div>
                <div><h4>Shringar</h4><Link href="/products/kanthi-haar-kundan">Haar</Link><Link href="/products/vaijayanti-moti-mala">Mala</Link><Link href="/products/bansuri-shringar-set">Bansuri and baajuband</Link><Link href="/products/devi-solah-shringar">Solah shringar</Link></div>
                <div><h4>Our material rules</h4><p className="mega-p">Plating, stones and metal are listed piece by piece. Peacock feathers are naturally shed, never plucked. Nothing is leather.</p></div>
                <Link href="/collections/mukut" className="mega-feature"><Image src="/img/kr-peacock.jpg" alt="" fill sizes="320px" /><span><em>Shringar</em>Mor mukut, set in kundan <Icon name="arrowRight" size={16} /></span></Link>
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

      <div className={"w-drawer" + (drawer ? " open" : "")} aria-hidden={!drawer}>
        <div className="w-drawer-scrim" onClick={() => setDrawer(false)} />
        <aside className="w-drawer-panel">
          <div className="w-drawer-top">
            <Wordmark tagline={false} />
            <button className="w-ico" aria-label="Close menu" onClick={() => setDrawer(false)}><Icon name="close" /></button>
          </div>
          <Link href="/size-guide" className="w-drawer-measure"><Icon name="ruler" /> Measure your Thakurji</Link>
          <p className="w-drawer-h">Shop by Thakurji</p>
          <div className="w-drawer-deities">
            {DEITIES.map((d) => (
              <Link key={d.id} href={`/collections/${d.id}`}><span className="md-arch sm"><Image src={d.img} alt="" fill sizes="64px" /></span>{d.name}</Link>
            ))}
          </div>
          <p className="w-drawer-h">Browse</p>
          {NAV.slice(1).map((n) => <Link key={n.label} href={n.href} className="w-drawer-a">{n.label}<Icon name="chevronRight" size={16} /></Link>)}
          <Link href="/my-thakurji" className="w-drawer-a">My Thakurji<Icon name="chevronRight" size={16} /></Link>
          <Link href="/app" className="w-drawer-a">Open the app<Icon name="chevronRight" size={16} /></Link>
          <p className="w-drawer-foot">{active ? `Dressing ${active.name}, ${deityName(active.deity)}, ${active.heightIn}″` : "Add your Thakurji to see only what fits."}</p>
        </aside>
      </div>
    </>
  );
}
