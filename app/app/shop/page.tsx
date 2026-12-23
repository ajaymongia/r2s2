"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { CATEGORIES, COLLECTIONS, DEITIES, LINES, LINE_IMG, POSHAK_LINES, PRODUCTS, collectionBySlug, type CategoryId, type DeityId, type LineId } from "@/lib/catalog";
import { Avatar, MCard, Sheet, fitsThakurji, useT, NavBar } from "../_components/ui";

const EDITS = ["winter", "festive", "nitya", "janmashtami", "navratri", "gifting"];
/* One soft tint per line, so the browse grid reads at a glance. */
const TINT: Record<string, string> = {};
const LINE_TILES: { id: LineId; img: string }[] = [...POSHAK_LINES.map((l) => ({ id: l, img: LINE_IMG[l]! })), { id: "ittar" as LineId, img: "/img/p/gulab-ittar.webp" }];
const count = (f: (p: (typeof PRODUCTS)[number]) => boolean) => PRODUCTS.filter(f).length;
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
    const inch = /^(\d+(?:\.\d+)?)\s*(?:inch|in|″|")$/.exec(term)?.[1]; // "4 inch" means every poshak made for that height
    let r = PRODUCTS.filter((p) =>
      (!inch || (p.fit !== "free" && p.sizes.includes(inch))) &&
      (!term || inch || [p.name, p.hindi, p.tagline, p.fabric, p.work, p.category, ...p.occasions].join(" ").toLowerCase().includes(term)) &&
      (!deity || p.deities.includes(deity)) &&
      (!col || col.match(p)) &&
      (!cats.length || cats.includes(p.category)) &&
      (!max || p.price <= max) &&
      (!mine || inch || !s.active || !!fitsThakurji(p, s.active)));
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
      <NavBar title={t("Categories", "श्रेणियाँ")} />
      <header className="m-shop-head">
        <div className="m-shop-title"><h1>{t("Categories", "श्रेणियाँ")}</h1><span>{t(`${PRODUCTS.length} pieces, all sized by inches`, `${PRODUCTS.length} पोशाकें, इंच के नाप में`)}</span></div>
        <div className={"m-search" + (focus ? " focus" : "")}>
          <Icon name="search" size={18} />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} placeholder={t("Poshak, ittar, pitambar, 4 inch…", "पोशाक, इत्र, पीताम्बर…")} type="search" enterKeyHint="search" />
          {q && <button onClick={() => setQ("")} aria-label="Clear"><Icon name="close" size={16} /></button>}
        </div>
      </header>

      {browsing ? (
        <>
          <section className="sp-sec">
            <div className="sp-h"><h2>{t("Shop by poshak type", "पोशाक का प्रकार")}</h2></div>
            <div className="sp-lines">
              {LINE_TILES.map((l, k) => (
                <button key={l.id} className={"sp-line" + (k === 0 ? " wide" : "")} style={{ ["--tint" as string]: TINT[l.id] }}
                  onClick={() => (l.id === "ittar" ? setCats(["ittar" as CategoryId]) : setEdit(l.id))}>
                  <span className="sp-line-txt"><b>{l.id === "ittar" ? t("Ittar", "इत्र") : s.lang === "hi" ? LINES[l.id].hindi : LINES[l.id].name}</b>
                    <em>{l.id === "ittar" ? t("Temple ittar", "मंदिर का इत्र") : t("Poshak", "पोशाक")} · {count((p) => p.line === l.id)}</em></span>
                  <span className="sp-line-img"><Image src={l.img} alt="" fill sizes="200px" /></span>
                </button>
              ))}
            </div>
          </section>

          <section className="sp-sec">
            <div className="sp-h"><h2>{t("Shop by Thakurji", "ठाकुर जी से चुनें")}</h2><span>{t("Every size, from 2″ to 24″", "हर नाप, 1″ से 26″")}</span></div>
            <div className="sp-gods">
              {DEITIES.map((d) => (
                <button key={d.id} onClick={() => setDeity(d.id)}>
                  <Avatar deity={d.id} size={68} />
                  <b>{s.lang === "hi" ? d.hindi : d.name}</b>
                </button>
              ))}
            </div>
          </section>

          <section className="sp-sec">
            <div className="sp-h"><h2>{t("Edits and seasons", "खास संग्रह")}</h2></div>
            <div className="sp-edits">
              {EDITS.map((e) => {
                const c = COLLECTIONS.find((x) => x.slug === e)!;
                return (
                  <button key={e} className="sp-edit" onClick={() => setEdit(e)}>
                    <span className="sp-edit-img"><Image src={c.img} alt="" fill sizes="160px" /></span>
                    <b>{c.title.split(":")[0]}</b><em>{count(c.match)} {t("pieces", "पीस")}</em>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="sp-all">
            <h2>{t("All pieces", "सभी")}</h2>
            {s.active && (
              <button className={"m-chip fit" + (mine ? " on" : "")} onClick={() => setMine(!mine)} aria-pressed={mine}>
                <Icon name={mine ? "check" : "ruler"} size={14} stroke={mine ? 2.4 : 1.6} />{t(`Fits ${s.active.name}`, `${s.active.name} के नाप का`)}
              </button>
            )}
            <button className={"m-chip" + (nFilters ? " on" : "")} onClick={() => setSheet(true)}><Icon name="filter" size={14} />{t("Filter", "फ़िल्टर")}{nFilters ? ` · ${nFilters}` : ""}</button>
          </div>
        </>
      ) : (
        <>
          <div className="sp-crumb">
            <button className="sp-crumb-back" onClick={() => { setQ(""); setDeity(null); setEdit(null); setCats([]); setMax(null); }} aria-label={t("All categories", "सभी श्रेणियाँ")}><Icon name="chevronLeft" size={18} /></button>
            <b>{edit ? collectionBySlug(edit)?.title : deity ? DEITIES.find((d) => d.id === deity)?.name : cats.length ? CATEGORIES.find((c) => c.id === cats[0])?.name : q ? `“${q}”` : t("Filtered", "फ़िल्टर")}</b>
          </div>
          <div className="m-chips">
            {s.active && (
              <button className={"m-chip fit" + (mine ? " on" : "")} onClick={() => setMine(!mine)} aria-pressed={mine}>
                <Icon name={mine ? "check" : "ruler"} size={14} stroke={mine ? 2.4 : 1.6} />{t(`Fits ${s.active.name}`, `${s.active.name} के नाप का`)}
              </button>
            )}
            <button className={"m-chip" + (nFilters ? " on" : "")} onClick={() => setSheet(true)}><Icon name="filter" size={14} />{t("Filter", "फ़िल्टर")}{nFilters ? ` · ${nFilters}` : ""}</button>
            {DEITIES.map((d) => (
              <button key={d.id} className={"m-chip" + (deity === d.id ? " on" : "")} onClick={() => setDeity(deity === d.id ? null : d.id)}>{s.lang === "hi" ? d.hindi : d.name}</button>
            ))}
          </div>
        </>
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
