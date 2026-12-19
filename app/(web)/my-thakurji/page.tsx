"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore, type Thakurji } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { DEITIES, PRODUCTS, bySlug, deityName, type DeityId } from "@/lib/catalog";
import { findSize } from "@/lib/sizing";
import { ProductCard } from "../_components/ProductCard";

const FORM_LABEL = { seated: "Seated", standing: "Standing", devi: "Devi" } as const;

export default function MyThakurji() {
  const s = useStore();
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState<{ deity: DeityId; name: string; heightIn: number }>({ deity: "laddu-gopal", name: "", heightIn: 4 });
  const [edit, setEdit] = useState<string | null>(null);

  const fitOf = (d: DeityId): Thakurji["fit"] => {
    const f = DEITIES.find((x) => x.id === d)?.fit;
    return f === "standing" || f === "devi" ? f : "seated";
  };
  const save = () => {
    s.saveThakurji({ deity: draft.deity, name: draft.name.trim() || deityName(draft.deity), fit: fitOf(draft.deity), heightIn: draft.heightIn });
    s.notify("Saved. Product pages now show what fits.");
    setAdding(false);
    setDraft({ deity: "laddu-gopal", name: "", heightIn: 4 });
  };
  const owned = Array.from(new Set(s.orders.flatMap((o) => o.slugs))).map((x) => bySlug(x)).filter(Boolean);
  const saved = s.wishlist.map((x) => bySlug(x)).filter(Boolean);

  return (
    <div className="mt">
      <header className="mt-head">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">My Thakurji</span></nav>
        <p className="eyebrow">मेरे ठाकुर जी</p>
        <h1>My Thakurji</h1>
        <p className="lede">Save each Thakurji you serve with their height. Every product page then preselects the size that fits, and the bag warns you if something will not.</p>
      </header>

      <section className="mt-profiles">
        {s.ready && s.thakurjis.map((t) => {
          const d = DEITIES.find((x) => x.id === t.deity)!;
          const r = findSize(t.fit, t.heightIn).row;
          const isActive = s.active?.id === t.id;
          const fits = PRODUCTS.filter((p) => p.fit === "free" || (p.fit === t.fit && r && p.sizes.includes(r.size))).length;
          return (
            <article key={t.id} className={"mt-card" + (isActive ? " active" : "")}>
              <span className="md-arch mt-arch"><Image src={d.img} alt="" fill sizes="120px" /></span>
              <div className="mt-card-body">
                <div className="mt-card-top">
                  <div><h3>{t.name}</h3><span>{d.name} · {FORM_LABEL[t.fit]}</span></div>
                  {isActive ? <span className="mt-tag">Shopping for</span> : <button className="mt-set" onClick={() => s.setActive(t.id)}>Shop for {t.name}</button>}
                </div>
                {edit === t.id ? (
                  <div className="mt-edit">
                    <label>Height in inches<input type="number" step="0.1" min="1.5" max="27" defaultValue={t.heightIn} id={"h-" + t.id} /></label>
                    <button className="btn btn-dark" onClick={() => { const v = Number((document.getElementById("h-" + t.id) as HTMLInputElement).value); if (v > 0) s.saveThakurji({ ...t, heightIn: v }); setEdit(null); }}>Save</button>
                  </div>
                ) : (
                  <dl className="mt-dl">
                    <div><dt>Height</dt><dd>{t.heightIn}″</dd></div>
                    <div><dt>Size</dt><dd>{r ? `${r.size}″` : "Made to measure"}</dd></div>
                    <div><dt>Fits now</dt><dd>{fits} pieces</dd></div>
                  </dl>
                )}
                <div className="mt-actions">
                  <button onClick={() => setEdit(edit === t.id ? null : t.id)}><Icon name="ruler" size={16} /> Re-measure</button>
                  <Link href={`/collections/${t.deity}`}><Icon name="bag" size={16} /> Shop</Link>
                  <button onClick={() => s.removeThakurji(t.id)} className="mt-rm">Remove</button>
                </div>
              </div>
            </article>
          );
        })}

        {adding ? (
          <div className="mt-card mt-new">
            <h3>Add a Thakurji</h3>
            <label>Who
              <select value={draft.deity} onChange={(e) => setDraft({ ...draft, deity: e.target.value as DeityId })}>
                {DEITIES.filter((d) => d.fit !== "free").map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </label>
            <label>What you call them<input placeholder="Kanha, Lalla, Thakurji…" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></label>
            <label>Height, base to head (inches)<input type="number" step="0.1" min="1.5" max="27" value={draft.heightIn} onChange={(e) => setDraft({ ...draft, heightIn: Number(e.target.value) })} /></label>
            <div className="mt-new-actions"><button className="btn btn-kumkum" onClick={save}>Save</button><button className="btn btn-line" onClick={() => setAdding(false)}>Cancel</button></div>
          </div>
        ) : (
          <button className="mt-card mt-add" onClick={() => setAdding(true)}>
            <Icon name="plus" size={28} />
            <b>Add a Thakurji</b>
            <span>Laddu Gopal, a Radha Krishna pair, Mata Rani…</span>
          </button>
        )}
      </section>

      <section className="sec mt-sec" id="wardrobe">
        <header className="sec-head split"><div><p className="eyebrow">Wardrobe</p><h2>What Thakurji already has</h2></div></header>
        {owned.length ? (
          <div className="pairs">{owned.map((p) => <ProductCard key={p!.slug} p={p!} />)}</div>
        ) : (
          <p className="mt-empty">{s.user ? "Pieces you order appear here, so you can plan the week’s shringar and get reminded when winter layers are due." : <>Pieces you order appear here once you <Link href="/login?next=%2Fmy-thakurji">log in</Link>.</>}</p>
        )}
      </section>

      <section className="sec mt-sec" id="saved">
        <header className="sec-head split"><div><p className="eyebrow">Saved</p><h2>For later</h2></div></header>
        {saved.length ? <div className="pairs">{saved.map((p) => <ProductCard key={p!.slug} p={p!} />)}</div> : <p className="mt-empty">Tap the heart on any piece to keep it here.</p>}
      </section>

      <section className="sec mt-sec" id="orders">
        <Link href={s.user ? "/account" : "/login?next=%2Faccount"} className="mt-acct">
          <span className="mt-acct-ico"><Icon name={s.user ? "box" : "user"} size={24} /></span>
          <span><b>{s.user ? "Orders, addresses and reminders" : "Login for orders, addresses and reminders"}</b>{s.user ? "They live in My account now: track an order, manage addresses and WhatsApp reminders." : "Thakurji sizes work without an account. Orders and addresses need you to log in."}</span>
          <Icon name="chevronRight" size={20} />
        </Link>
      </section>
    </div>
  );
}
