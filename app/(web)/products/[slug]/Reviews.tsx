"use client";
import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { deityName, type Product } from "@/lib/catalog";
import type { Review } from "@/lib/community";

export function Reviews({ p, reviews }: { p: Product; reviews: Review[] }) {
  const [f, setF] = useState<string>("all");
  const dist = [0.84, 0.11, 0.03, 0.01, 0.01];
  const photos = reviews.filter((r) => r.photo);
  const sizes = Array.from(new Set(reviews.map((r) => r.size)));
  const shown = reviews.filter((r) => f === "all" || (f === "photos" ? !!r.photo : f.startsWith("s:") ? r.size === f.slice(2) : r.deity === f.slice(2)));

  return (
    <section className="sec rv" id="reviews">
      <header className="sec-head split"><div><p className="eyebrow">Reviews</p><h2>From homes that dress their Thakurji</h2></div></header>
      <div className="rv-grid">
        <aside className="rv-sum">
          <div className="rv-score"><b>{p.rating.toFixed(1)}</b><span className="stars lg" style={{ ["--r" as string]: p.rating }} aria-hidden /><em>{p.reviews} reviews · {Math.round(p.reviews * 0.3)} with photos</em></div>
          <div className="rv-dist">
            {dist.map((d, k) => <div key={k}><span>{5 - k}</span><i><b style={{ width: d * 100 + "%" }} /></i><em>{Math.round(d * 100)}%</em></div>)}
          </div>
          <div className="rv-fit">
            <span>How it fits</span>
            <div className="rv-fit-bar"><i style={{ left: "52%" }} /></div>
            <div className="rv-fit-l"><em>Runs small</em><em>True to size</em><em>Runs large</em></div>
          </div>
          {photos.length > 0 && (
            <div className="rv-photos">
              {photos.slice(0, 4).map((r) => <button key={r.name} onClick={() => setF("photos")}><Image src={r.photo!} alt="" fill sizes="80px" /></button>)}
            </div>
          )}
        </aside>
        <div>
          <div className="rv-filters">
            {[["all", "All"], ["photos", "With shringar photos"], ...sizes.map((s) => ["s:" + s, `Size ${s}″`]), ...Array.from(new Set(reviews.map((r) => r.deity))).map((d) => ["d:" + d, deityName(d)])].map(([k, l]) => (
              <button key={k} className={f === k ? "on" : ""} onClick={() => setF(k)}>{l}</button>
            ))}
          </div>
          <div className="rv-list">
            {shown.map((r) => (
              <article key={r.name + r.title} className="rv-item">
                <div className="rv-item-h">
                  <span className="stars" style={{ ["--r" as string]: r.rating }} aria-label={`${r.rating} out of 5`} />
                  <b>{r.title}</b>
                </div>
                <p>{r.body}</p>
                <div className="rv-meta">
                  <span>{r.name}, {r.place}</span>
                  <span>{deityName(r.deity)} · size {r.size}″</span>
                  {r.verified && <span className="rv-ver"><Icon name="check" size={13} stroke={2} /> Verified order</span>}
                  <span>{r.when}</span>
                </div>
                {r.photo && <div className="rv-img"><Image src={r.photo} alt="Customer’s shringar photo" fill sizes="160px" /></div>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
