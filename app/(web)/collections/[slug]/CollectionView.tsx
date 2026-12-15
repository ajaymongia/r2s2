"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { CATEGORIES, DEITIES, type CategoryId, type DeityId, type Occasion, type Product } from "@/lib/catalog";
import { sizeFor } from "@/lib/sizing";
import { ProductCard } from "../../_components/ProductCard";

const PRICE = [
  { id: "u1000", label: "Under ₹1,000", test: (n: number) => n < 1000 },
  { id: "1-2.5", label: "₹1,000–2,500", test: (n: number) => n >= 1000 && n <= 2500 },
  { id: "2.5-5", label: "₹2,500–5,000", test: (n: number) => n > 2500 && n <= 5000 },
  { id: "5plus", label: "Above ₹5,000", test: (n: number) => n > 5000 },
];
const OCC: Record<Occasion, string> = { daily: "Daily seva", winter: "Winter", summer: "Summer", festive: "Festive", janmashtami: "Janmashtami", holi: "Holi", navratri: "Navratri", basant: "Basant", teej: "Teej and Jhulan", diwali: "Diwali", shivratri: "Shivratri" };
const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "New first" },
  { id: "price-asc", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
  { id: "rating", label: "Most loved" },
];

const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

export function CollectionView({ products, initialFit, initialSize }: { products: Product[]; initialFit?: string; initialSize?: string }) {
  const { active, ready } = useStore();
  const [deities, setDeities] = useState<DeityId[]>([]);
  const [cats, setCats] = useState<CategoryId[]>([]);
  const [sizes, setSizes] = useState<string[]>(initialSize ? [initialSize] : []);
  const [fitSys] = useState<string | undefined>(initialFit);
  const [occ, setOcc] = useState<Occasion[]>([]);
  const [price, setPrice] = useState<string[]>([]);
  const [mto, setMto] = useState(false);
  const [mine, setMine] = useState(false);
  const [sort, setSort] = useState("featured");
  const [dense, setDense] = useState(false);
  const [panel, setPanel] = useState(true);
  const [sheet, setSheet] = useState(false);

  const facets = useMemo(() => {
    const d = DEITIES.filter((x) => products.some((p) => p.deities.includes(x.id)));
    const c = CATEGORIES.filter((x) => products.some((p) => p.category === x.id));
    const s = Array.from(new Set(products.filter((p) => p.fit !== "free" && p.fit !== "mukut").flatMap((p) => p.sizes))).sort((a, b) => Number(a) - Number(b));
    const o = (Object.keys(OCC) as Occasion[]).filter((k) => products.some((p) => p.occasions.includes(k)));
    return { d, c, s, o };
  }, [products]);

  const list = useMemo(() => {
    let l = products.filter((p) =>
      (!deities.length || p.deities.some((d) => deities.includes(d))) &&
      (!cats.length || cats.includes(p.category)) &&
      (!sizes.length || p.fit === "free" || ((!fitSys || p.fit === fitSys || p.fit === "mukut") && sizes.some((s) => p.sizes.includes(s)))) &&
      (!occ.length || p.occasions.some((o) => occ.includes(o))) &&
      (!price.length || PRICE.filter((x) => price.includes(x.id)).some((x) => x.test(p.price))) &&
      (!mto || p.madeToOrder) &&
      (!mine || !active || sizeFor(p, active.fit, active.heightIn) !== null),
    );
    if (sort === "price-asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "rating") l = [...l].sort((a, b) => b.rating * Math.log(b.reviews + 1) - a.rating * Math.log(a.reviews + 1));
    if (sort === "new") l = [...l].sort((a, b) => Number(b.badge === "New") - Number(a.badge === "New"));
    return l;
  }, [products, deities, cats, sizes, fitSys, occ, price, mto, mine, active, sort]);

  const chips = [
    ...deities.map((d) => ({ k: "d" + d, label: DEITIES.find((x) => x.id === d)?.name ?? d, off: () => setDeities(toggle(deities, d)) })),
    ...cats.map((c) => ({ k: "c" + c, label: CATEGORIES.find((x) => x.id === c)?.name ?? c, off: () => setCats(toggle(cats, c)) })),
    ...sizes.map((s) => ({ k: "s" + s, label: `${s}″`, off: () => setSizes(toggle(sizes, s)) })),
    ...occ.map((o) => ({ k: "o" + o, label: OCC[o], off: () => setOcc(toggle(occ, o)) })),
    ...price.map((p) => ({ k: "p" + p, label: PRICE.find((x) => x.id === p)!.label, off: () => setPrice(toggle(price, p)) })),
    ...(mto ? [{ k: "mto", label: "Made to order", off: () => setMto(false) }] : []),
  ];
  const clear = () => { setDeities([]); setCats([]); setSizes([]); setOcc([]); setPrice([]); setMto(false); setMine(false); };

  const filters = (
    <div className="flt">
      {facets.d.length > 1 && (
        <fieldset><legend>Thakurji</legend>
          {facets.d.map((d) => <label key={d.id} className="chk"><input type="checkbox" checked={deities.includes(d.id)} onChange={() => setDeities(toggle(deities, d.id))} /><span>{d.name}</span><em>{products.filter((p) => p.deities.includes(d.id)).length}</em></label>)}
        </fieldset>
      )}
      {facets.c.length > 1 && (
        <fieldset><legend>Category</legend>
          {facets.c.map((c) => <label key={c.id} className="chk"><input type="checkbox" checked={cats.includes(c.id)} onChange={() => setCats(toggle(cats, c.id))} /><span>{c.name}</span><em>{products.filter((p) => p.category === c.id).length}</em></label>)}
        </fieldset>
      )}
      {facets.s.length > 0 && (
        <fieldset><legend>Idol height <Link href="/size-guide" className="flt-help">How to measure</Link></legend>
          <div className="flt-sizes">
            {facets.s.map((s) => <button key={s} className={sizes.includes(s) ? "on" : ""} aria-pressed={sizes.includes(s)} onClick={() => setSizes(toggle(sizes, s))}>{s}″</button>)}
          </div>
        </fieldset>
      )}
      {facets.o.length > 1 && (
        <fieldset><legend>Occasion</legend>
          {facets.o.map((o) => <label key={o} className="chk"><input type="checkbox" checked={occ.includes(o)} onChange={() => setOcc(toggle(occ, o))} /><span>{OCC[o]}</span></label>)}
        </fieldset>
      )}
      <fieldset><legend>Price</legend>
        {PRICE.map((x) => <label key={x.id} className="chk"><input type="checkbox" checked={price.includes(x.id)} onChange={() => setPrice(toggle(price, x.id))} /><span>{x.label}</span></label>)}
      </fieldset>
      <fieldset><legend>Making</legend>
        <label className="chk"><input type="checkbox" checked={mto} onChange={() => setMto(!mto)} /><span>Made to measure</span></label>
      </fieldset>
    </div>
  );

  return (
    <section className="col">
      <div className="col-bar">
        <button className="col-filter-btn" onClick={() => (window.innerWidth < 960 ? setSheet(true) : setPanel(!panel))}>
          <Icon name="filter" size={18} /> {panel ? "Hide filters" : "Filters"}{chips.length > 0 && <i>{chips.length}</i>}
        </button>
        <span className="col-count">{list.length} {list.length === 1 ? "piece" : "pieces"}</span>
        {ready && active ? (
          <label className={"col-mine" + (mine ? " on" : "")}>
            <input type="checkbox" checked={mine} onChange={() => setMine(!mine)} />
            <span className="sw" aria-hidden />
            Only what fits {active.name}, {active.heightIn}″
          </label>
        ) : (
          <Link href="/size-guide" className="col-mine-add"><Icon name="ruler" size={16} /> Add your Thakurji’s height to filter by fit</Link>
        )}
        <div className="col-bar-r">
          <label className="col-sort">
            <span>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>{SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select>
            <Icon name="chevronDown" size={14} />
          </label>
          <div className="col-density" role="group" aria-label="Grid density">
            <button className={!dense ? "on" : ""} onClick={() => setDense(false)} aria-label="Large tiles"><Icon name="grid" size={18} /></button>
            <button className={dense ? "on" : ""} onClick={() => setDense(true)} aria-label="Small tiles"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 3h5v5H3zM10 3h4v5h-4zM16 3h5v5h-5zM3 10h5v4H3zM10 10h4v4h-4zM16 10h5v4h-5zM3 16h5v5H3zM10 16h4v5h-4zM16 16h5v5h-5z" /></svg></button>
          </div>
        </div>
      </div>
      {chips.length > 0 && (
        <div className="col-chips">
          {chips.map((c) => <button key={c.k} onClick={c.off}>{c.label} <Icon name="close" size={14} /></button>)}
          <button className="col-clear" onClick={clear}>Clear all</button>
        </div>
      )}
      <div className={"col-body" + (panel ? "" : " no-panel")}>
        {panel && <aside className="col-side">{filters}</aside>}
        <div className={"col-grid" + (dense ? " dense" : "")}>
          {list.map((p, k) => (
            <div key={p.slug} className="col-cell" style={{ animationDelay: `${Math.min(k, 8) * 40}ms` }}>
              <ProductCard p={p} priority={k < 3} />
            </div>
          )).flatMap((el, k) => (k === 3 && !chips.length && !mine && list.length > 6 ? [
            <Link key="measure" href="/size-guide" className="col-editorial">
              <Icon name="ruler" size={28} />
              <span className="eyebrow">Two minutes</span>
              <b>Measure your Thakurji once. See only what fits, everywhere.</b>
              <span className="link-arrow">Open the size guide <Icon name="arrowRight" size={16} /></span>
            </Link>, el] : [el]))}
          {list.length === 0 && (
            <div className="col-empty">
              <h3>Nothing matches yet</h3>
              <p>We make most pieces to measure. Send a photo of your Thakurji on WhatsApp and we will quote within the hour.</p>
              <button className="btn btn-line" onClick={clear}>Clear filters</button>
            </div>
          )}
        </div>
      </div>
      <div className={"w-sheet" + (sheet ? " open" : "")} aria-hidden={!sheet}>
        <div className="w-drawer-scrim" onClick={() => setSheet(false)} />
        <div className="w-sheet-panel">
          <div className="w-sheet-head"><b>Filters</b><button onClick={clear}>Clear</button></div>
          <div className="w-sheet-body">{filters}</div>
          <button className="btn btn-dark btn-block" onClick={() => setSheet(false)}>Show {list.length} pieces</button>
        </div>
      </div>
    </section>
  );
}
