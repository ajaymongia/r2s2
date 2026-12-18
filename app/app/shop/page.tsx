"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { CATEGORIES, COLLECTIONS, DEITIES, PRODUCTS, collectionBySlug, type CategoryId, type DeityId } from "@/lib/catalog";
import { Avatar, MCard, Sheet, fitsThakurji, useT, NavBar } from "../_components/ui";

const EDITS = ["winter", "festive", "nitya", "janmashtami", "navratri", "gifting", "made-to-order"];
type Sort = "featured" | "new" | "price-asc" | "price-desc" | "rating";

export default function Shop() {
  const s = useStore();
  const t = useT();
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [focus, setFocus] = useState(false);
  const [deity, setDeity] = useState<DeityId | null>(null);
  const [edit, setEdit] = useState<string | null>(null);
  const [cats, setCats] = useState<CategoryId[]>([]);
  const [max, setMax] = useState<number | null>(null);
  const [sort, setSort] = useState<Sort>("featured");
  const [mine, setMine] = useState(false);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    const u = new URLSearchParams(location.search);
    const c = u.get("c");
    if (c) {
      if (DEITIES.some((d) => d.id === c)) setDeity(c as DeityId);
      else if (CATEGORIES.some((x) => x.id === c)) setCats([c as CategoryId]);
      else if (collectionBySlug(c)) setEdit(c);
    }
    if (u.get("q")) setQ(u.get("q")!);
    if (u.get("focus")) input.current?.focus();
  }, []);

  useEffect(() => { if (s.active) setMine(true); }, [s.active]);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const col = edit ? collectionBySlug(edit) : null;
    let r = PRODUCTS.filter((p) =>
      (!term || [p.name, p.hindi, p.tagline, p.fabric, p.work, p.category, ...p.occasions].join(" ").toLowerCase().includes(term)) &&
      (!deity || p.deities.includes(deity)) &&
      (!col || col.match(p)) &&
      (!cats.length || cats.includes(p.category)) &&
      (!max || p.price <= max) &&
      (!mine || !s.active || !!fitsThakurji(p, s.active)));
    if (sort === "price-asc") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    if (sort === "new") r = [...r].sort((a, b) => Number(b.badge === "New") - Number(a.badge === "New"));
    return r;
  }, [q, deity, edit, cats, max, sort, mine, s.active]);

  const nFilters = cats.length + (max ? 1 : 0) + (sort !== "featured" ? 1 : 0);
  const browsing = !q && !deity && !edit && !cats.length && !max;

  return (
    <div className="m-page">
      <NavBar title={t("Shop", "दुकान")} />
      <header className="m-shop-head">
        <div className="m-shop-title"><h1>{t("Shop", "दुकान")}</h1><span>{t(`${PRODUCTS.length} pieces, all sized by inches`, `${PRODUCTS.length} पोशाकें, इंच के नाप में`)}</span></div>
        <div className={"m-search" + (focus ? " focus" : "")}>
          <Icon name="search" size={18} />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} placeholder={t("Poshak, ittar, pitambar, 4 inch…", "पोशाक, इत्र, पीताम्बर…")} type="search" enterKeyHint="search" />
          {q && <button onClick={() => setQ("")} aria-label="Clear"><Icon name="close" size={16} /></button>}
        </div>
      </header>

      <div className="m-deities" role="list">
        <button role="listitem" className={!deity ? "on" : ""} onClick={() => setDeity(null)}><span className="m-deity-all"><Icon name="grid" size={22} /></span><span>{t("All", "सभी")}</span></button>
        {DEITIES.map((d) => (
          <button role="listitem" key={d.id} className={deity === d.id ? "on" : ""} onClick={() => setDeity(deity === d.id ? null : d.id)}>
            <Avatar deity={d.id} size={58} />
            <span>{s.lang === "hi" ? d.hindi : d.name.replace(" ji", "")}</span>
          </button>
        ))}
      </div>

      <div className="m-chips">
        {s.active && (
          <button className={"m-chip fit" + (mine ? " on" : "")} onClick={() => setMine(!mine)} aria-pressed={mine}>
            <Icon name={mine ? "check" : "ruler"} size={14} stroke={mine ? 2.4 : 1.6} />{t(`Fits ${s.active.name}`, `${s.active.name} के नाप का`)}
          </button>
        )}
        <button className={"m-chip" + (nFilters ? " on" : "")} onClick={() => setSheet(true)}><Icon name="filter" size={14} />{t("Filter", "फ़िल्टर")}{nFilters ? ` · ${nFilters}` : ""}</button>
        {EDITS.map((e) => {
          const c = COLLECTIONS.find((x) => x.slug === e)!;
          return <button key={e} className={"m-chip" + (edit === e ? " on" : "")} onClick={() => setEdit(edit === e ? null : e)}>{c.title.split(":")[0]}</button>;
        })}
      </div>

      {browsing && (
        <div className="m-cats">
          {CATEGORIES.map((c, k) => (
            <button key={c.id} className={"m-cat" + (k === 0 ? " big" : "")} onClick={() => setCats([c.id])}>
              <Image src={c.img} alt="" fill sizes="(max-width: 600px) 50vw, 200px" />
              <span><b>{s.lang === "hi" ? c.hindi : c.name}</b>{k === 0 && <em>{c.blurb}</em>}</span>
            </button>
          ))}
        </div>
      )}

      <div className="m-count">
        <b>{list.length}</b> {t(list.length === 1 ? "piece" : "pieces", "पोशाकें")}
        {mine && s.active && <span>{t(` that fit ${s.active.name} (${s.active.heightIn}″)`, ` ${s.active.name} (${s.active.heightIn}″) के लिए`)}</span>}
      </div>

      {list.length ? (
        <div className="m-grid" data-stagger key={list.map((p) => p.slug).join()}>{list.map((p) => <MCard key={p.slug} p={p} />)}</div>
      ) : (
        <div className="m-empty">
          <Icon name="search" size={28} />
          <b>{t("Nothing matches yet", "कुछ नहीं मिला")}</b>
          <p>{mine ? t("Try turning off the size filter, or ask us to make one to measure.", "नाप फ़िल्टर हटाकर देखें।") : t("Try fewer filters.", "कम फ़िल्टर आज़माएँ।")}</p>
          <button className="m-btn ghost" onClick={() => { setQ(""); setDeity(null); setEdit(null); setCats([]); setMax(null); setMine(false); }}>{t("Clear everything", "सब हटाएँ")}</button>
        </div>
      )}

      <Sheet open={sheet} onClose={() => setSheet(false)} title={t("Filter and sort", "फ़िल्टर")}>
        <p className="m-label">{t("Sort", "क्रम")}</p>
        <div className="m-seg wrap">
          {([["featured", "Featured"], ["new", "Newest"], ["rating", "Top rated"], ["price-asc", "Price ↑"], ["price-desc", "Price ↓"]] as const).map(([k, l]) => (
            <button key={k} className={sort === k ? "on" : ""} onClick={() => setSort(k)}>{l}</button>
          ))}
        </div>
        <p className="m-label">{t("Category", "श्रेणी")}</p>
        <div className="m-seg wrap">
          {CATEGORIES.map((c) => (
            <button key={c.id} className={cats.includes(c.id) ? "on" : ""} onClick={() => setCats(cats.includes(c.id) ? cats.filter((x) => x !== c.id) : [...cats, c.id])}>{c.name}</button>
          ))}
        </div>
        <p className="m-label">{t("Budget", "बजट")}</p>
        <div className="m-seg wrap">
          {[null, 1000, 2500, 5000].map((m) => (
            <button key={String(m)} className={max === m ? "on" : ""} onClick={() => setMax(m)}>{m ? `Under ₹${m.toLocaleString("en-IN")}` : "Any"}</button>
          ))}
        </div>
        <div className="m-sheet-foot">
          <button className="m-btn ghost" onClick={() => { setCats([]); setMax(null); setSort("featured"); }}>{t("Reset", "रीसेट")}</button>
          <button className="m-btn primary" onClick={() => setSheet(false)}>{t(`Show ${list.length}`, `${list.length} दिखाएँ`)}</button>
        </div>
      </Sheet>
    </div>
  );
}
