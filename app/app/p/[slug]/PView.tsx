"use client";
import { burstFrom } from "@/components/motion/petals";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { PRODUCTS, SIZE_TABLES, bySlug, priceFor, sizeLabel } from "@/lib/catalog";
import { FESTIVALS } from "@/lib/festivals";
import { REVIEWS } from "@/lib/community";
import { money } from "@/lib/money";
import { MCard, Sheet, ThakurjiForm, fitsThakurji, useT, device } from "../../_components/ui";

export function PView({ slug }: { slug: string }) {
  const p = bySlug(slug)!;
  const s = useStore();
  const t = useT();
  const router = useRouter();
  const track = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLDivElement>(null);
  const [img, setImg] = useState(0);
  const fit = fitsThakurji(p, s.active);
  const [size, setSize] = useState<string | null>(p.sizePrices ? p.sizes[0] : p.fit === "free" ? null : fit ?? null);
  const [color, setColor] = useState(p.colors?.[0]?.name);
  const [tab, setTab] = useState<"details" | "karigar" | "care">("details");
  const [guide, setGuide] = useState(false);
  const [addT, setAddT] = useState(false);
  const [added, setAdded] = useState(false);
  const [shake, setShake] = useState(false);
  const wished = s.wishlist.includes(p.slug);

  useEffect(() => { if (fit && !size) setSize(fit); }, [fit, size]);

  const onScroll = () => {
    const el = track.current;
    if (el) setImg(Math.round(el.scrollLeft / el.clientWidth));
  };
  const add = (e?: React.MouseEvent<HTMLButtonElement>) => {
    if (p.fit !== "free" && !size) {
      sizeRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return false;
    }
    s.add(p.slug, size ?? undefined, color, 1);
    burstFrom(e?.currentTarget, { host: device(), count: 28, power: 10 });
    setAdded(true);
    setTimeout(() => setAdded(false), 3200);
    return true;
  };
  const share = async () => {
    const url = location.origin + `/products/${p.slug}`;
    try {
      if (navigator.share) await navigator.share({ title: p.name, url });
      else { await navigator.clipboard.writeText(url); s.notify(t("Link copied", "लिंक कॉपी हुआ")); }
    } catch { /* dismissed */ }
  };

  const india = s.currency === "INR";
  const days = india ? (p.madeToOrder ? 14 : 4) : p.madeToOrder ? 18 : 8;
  const eta = new Date(Date.now() + days * 86_400_000);
  const intime = FESTIVALS.find((f) => new Date(f.date + "T00:00:00") >= eta);
  const table = p.fit === "free" ? null : SIZE_TABLES[p.fit];
  const reviews = REVIEWS.filter((r) => p.deities.includes(r.deity)).slice(0, 2);
  const similar = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category && !(p.pairsWith ?? []).includes(x.slug)).slice(0, 8);
  const pairs = (p.pairsWith ?? []).map((x) => bySlug(x)).filter((x): x is NonNullable<typeof x> => !!x);

  return (
    <div className="m-pdp pd">
      {/* ---------- solid app bar ---------- */}
      <header className="pd-bar">
        <button className="pd-ico" onClick={() => (history.length > 1 ? router.back() : router.push("/app/shop"))} aria-label="Back"><Icon name="arrowLeft" size={22} /></button>
        <span className="pd-bar-t">{p.name}</span>
        <Link href="/app/shop?focus=1" className="pd-ico" aria-label="Search"><Icon name="search" size={21} /></Link>
        <button className="pd-ico" onClick={share} aria-label="Share"><Icon name="share" size={20} /></button>
        <Link href="/app/bag" className="pd-ico" aria-label={`Bag, ${s.count} items`} data-bag-target=""><Icon name="bag" size={21} />{s.count > 0 && <i className="pd-n">{s.count}</i>}</Link>
      </header>

      {/* ---------- gallery ---------- */}
      <section className="pd-gal">
        <div className="m-pdp-track pd-track" ref={track} onScroll={onScroll}>
          {p.images.map((src, k) => (
            <div key={src} className="m-pdp-slide pd-slide"><Image src={src} alt={k === 0 ? p.name : ""} fill sizes="(max-width: 600px) 100vw, 430px" priority={k === 0} /></div>
          ))}
        </div>
        <button className={"pd-wish" + (wished ? " on" : "")} onClick={(e) => { if (!wished) burstFrom(e.currentTarget, { host: device(), count: 12, power: 5, spread: 1.5, kinds: ["heart", "heart", "rose"] }); s.toggleWish(p.slug); }} aria-label={wished ? "Remove from saved" : "Save"}><Icon name="heart" size={20} fill={wished ? "currentColor" : "none"} /></button>
        {p.badge && <span className="pd-badge">{p.badge}</span>}
        <span className="pd-ref"><Icon name="eye" size={13} /> {p.refIdol}</span>
        {p.images.length > 1 && <div className="pd-dots">{p.images.map((x, k) => <i key={x} className={k === img ? "on" : ""} />)}</div>}
      </section>

      {/* ---------- title, rating, price ---------- */}
      <section className="pd-sec pd-head">
        <h1>{p.name} <span className="deva">{p.hindi}</span></h1>
        <p className="pd-tag">{p.tagline}</p>
        <a href="#pd-reviews" className="pd-rating"><span className="m-card-rate">{p.rating.toFixed(1)}<Icon name="star" size={10} fill="currentColor" stroke={0} /></span><span>{p.reviews} {t("ratings", "रेटिंग")}</span></a>
        <div className="pd-price"><b>{money(priceFor(p, size ?? undefined), s.currency)}</b><span>{india ? t("incl. GST", "GST सहित") : t("Duties and shipping included", "शुल्क सहित")}</span></div>
        {!p.madeToOrder && india && <p className="stk"><i aria-hidden />{t("In stock. Pay on delivery available", "उपलब्ध। डिलीवरी पर भुगतान")}</p>}
      </section>

      {/* ---------- size ---------- */}
      {(p.fit !== "free" || (p.colors && p.colors.length > 0)) && (
        <section className="pd-sec">
          {p.fit !== "free" && (
            s.active ? (
              <div className={"pd-fit" + (fit ? " ok" : "")}>
                <span className="pd-fit-ico"><Icon name={fit ? "check" : "ruler"} size={18} stroke={fit ? 2.4 : 1.6} /></span>
                <span>{fit ? <><b>{t(`Size ${sizeLabel(p.fit, fit)} fits ${s.active.name}`, `${sizeLabel(p.fit, fit)} ${s.active.name} के नाप का`)}</b>{t(`Picked from ${s.active.heightIn}″, base to head`, `${s.active.heightIn}″ के आधार पर`)}</> : <><b>{t(`Not made for ${s.active.name}`, `${s.active.name} के लिए नहीं`)}</b>{t(`Made for ${p.refIdol.toLowerCase()}. Ask us to make one to measure.`, "नाप के अनुसार बनवाएँ")}</>}</span>
              </div>
            ) : (
              <button className="pd-fit ask" onClick={() => setAddT(true)}>
                <span className="pd-fit-ico"><Icon name="ruler" size={18} /></span>
                <span><b>{t("Which size fits?", "कौन सा नाप?")}</b>{t("Add your Thakurji’s height once", "एक बार ऊँचाई जोड़ें")}</span>
                <Icon name="chevronRight" size={18} />
              </button>
            )
          )}

          {p.colors && p.colors.length > 0 && (
            <div className="pd-opt">
              <div className="pd-opt-h"><span>{t("Colour", "रंग")}: <b>{color}</b></span></div>
              <div className="pd-colors">
                {p.colors.map((c) => (
                  <button key={c.name} className={color === c.name ? "on" : ""} onClick={() => setColor(c.name)}><i style={{ background: c.hex }} />{c.name}</button>
                ))}
              </div>
            </div>
          )}

          {p.fit !== "free" && (
            <div className={"pd-opt" + (shake ? " shake" : "")} ref={sizeRef}>
              <div className="pd-opt-h"><span>{p.fit === "mukut" ? t("Mukut size", "मुकुट नाप") : t("Idol height, base to head", "मूर्ति की ऊँचाई")}{size ? <>: <b>{sizeLabel(p.fit, size)}</b></> : null}</span><button onClick={() => setGuide(true)}>{t("Find my size", "मेरा नाप")}</button></div>
              <div className="pd-sizes">
                {p.sizes.map((x) => (
                  <button key={x} className={(size === x ? "on" : "") + (fit === x ? " fits" : "")} onClick={() => setSize(x)} aria-pressed={size === x}>{sizeLabel(p.fit, x)}{fit === x && <em>{t("Fits", "सही")}</em>}</button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {p.sizePrices && (
        <section className="pd-sec">
          <div className="pd-opt">
            <div className="pd-opt-h"><span>{t("Bottle size", "बोतल")}{size ? <>: <b>{size}</b></> : null}</span></div>
            <div className="pd-sizes">
              {p.sizes.map((x) => (
                <button key={x} className={size === x ? "on" : ""} onClick={() => setSize(x)} aria-pressed={size === x}>{x}</button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- delivery and promises ---------- */}
      <section className="pd-sec">
        <div className="pd-del">
          <span className="pd-del-ico"><Icon name="truck" size={20} /></span>
          <span><b>{t("Delivery by", "डिलीवरी")} {eta.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</b>{intime ? <em>{t(`In time for ${intime.name}`, `${intime.hindi} से पहले`)}</em> : null}<small>{india ? t(`Free shipping above ${money(999, s.currency)}`, `${money(999, s.currency)} से ऊपर मुफ़्त`) : t("Ships worldwide, duties included", "दुनिया भर में")}</small></span>
        </div>
        {p.madeToOrder && <p className="pd-mto"><Icon name="scissors" size={16} /> {t("Made to order. We send a photo of the cut panels on WhatsApp before stitching.", "ऑर्डर पर बनाया जाता है।")}</p>}
        <ul className="pd-promise">
          <li><span><Icon name="refresh" size={20} /></span>{t("Fit Promise", "फ़िट वादा")}</li>
          <li><span><Icon name="video" size={20} /></span>{t("Dispatch video", "डिस्पैच वीडियो")}</li>
          <li><span><Icon name="hand" size={20} /></span>{t("Handmade", "हस्तनिर्मित")}</li>
          <li><span><Icon name="shield" size={20} /></span>{t("Secure UPI", "सुरक्षित UPI")}</li>
        </ul>
      </section>

      {/* ---------- details ---------- */}
      <section className="pd-sec">
        <h2 className="pd-h">{t("Product details", "उत्पाद विवरण")}</h2>
        <dl className="pd-dl">
          <div><dt>{t("Fabric", "कपड़ा")}</dt><dd>{p.fabric}</dd></div>
          <div><dt>{t("Work", "काम")}</dt><dd>{p.work}</dd></div>
          <div><dt>{t("In the box", "बॉक्स में")}</dt><dd>{p.contents.join(", ")}</dd></div>
          <div><dt>{t("Made for", "किनके लिए")}</dt><dd>{p.refIdol}</dd></div>
        </dl>
        <p className="pd-story">{p.story}</p>
      </section>

      <section className="pd-sec">
        <h2 className="pd-h">{t("Made by", "कारीगर")}</h2>
        <div className="pd-kar">
          <span className="pd-kar-img"><Image src="/img/cr-hands.jpg" alt="" fill sizes="128px" /></span>
          <div>
            <b>{p.karigar.workshop}</b>
            <span>{p.karigar.lead} · {p.karigar.place}</span>
            <p>{p.karigar.craft}. {t(`About ${p.karigar.days} days of handwork.`, `लगभग ${p.karigar.days} दिन का हाथ का काम।`)}</p>
          </div>
        </div>
        <details className="pd-care">
          <summary>{t("Care instructions", "देखभाल")}<Icon name="chevronDown" size={18} /></summary>
          <p>{p.care}</p>
        </details>
      </section>

      {/* ---------- ratings ---------- */}
      <section className="pd-sec" id="pd-reviews">
        <h2 className="pd-h">{t("Ratings and reviews", "रेटिंग और समीक्षाएँ")}</h2>
        <div className="pd-score">
          <b>{p.rating.toFixed(1)}<Icon name="star" size={18} fill="currentColor" stroke={0} /></b>
          <span>{p.reviews} {t("ratings from homes that bought it", "रेटिंग")}</span>
        </div>
        {reviews.length > 0 && (
          <div className="pd-reviews">
            {reviews.map((r) => (
              <figure key={r.name} className="pd-review">
                <div><span className="m-card-rate">{r.rating}<Icon name="star" size={10} fill="currentColor" stroke={0} /></span><b>{r.title}</b></div>
                <blockquote>{r.body}</blockquote>
                <figcaption>{r.name}, {r.place} · {r.size}{r.verified ? <em><Icon name="check" size={12} stroke={2.4} /> {t("Verified buyer", "सत्यापित")}</em> : null}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {pairs.length > 0 && (
        <section className="pd-sec">
          <h2 className="pd-h">{t("Complete the shringar", "साथ में पहनाएँ")}</h2>
          <div className="m-rail pd-rail">{pairs.map((x) => <MCard key={x.slug} p={x} w={150} />)}</div>
        </section>
      )}
      {similar.length > 0 && (
        <section className="pd-sec">
          <h2 className="pd-h">{t("More like this", "ऐसे और")}</h2>
          <div className="m-rail pd-rail">{similar.map((x) => <MCard key={x.slug} p={x} w={150} />)}</div>
        </section>
      )}

      {/* ---------- buy bar ---------- */}
      <div className="m-buybar pd-buy">
        {added ? (
          <Link href="/app/bag" className="pd-btn solid buy"><Icon name="check" size={18} stroke={2.4} /> {t(`Go to bag (${s.count})`, `बैग (${s.count})`)}</Link>
        ) : (
          <button className="pd-btn solid buy" onClick={add}>{t(`Add to bag, ${money(priceFor(p, size ?? undefined), s.currency)}`, `बैग में डालें, ${money(priceFor(p, size ?? undefined), s.currency)}`)}</button>
        )}
        <button className="pd-btn line" onClick={(e) => { if (add(e)) router.push("/app/bag"); }}>{t("Buy now", "अभी खरीदें")}</button>
      </div>

      <Sheet open={guide} onClose={() => setGuide(false)} title={table?.title ?? ""}>
        {table && (
          <>
            <p className="m-sheet-p">{table.measure}.</p>
            <table className="m-table">
              <thead><tr><th>{t("Size", "नाप")}</th><th>{t("Idol height", "ऊँचाई")}</th><th>{table.extraLabel}</th></tr></thead>
              <tbody>
                {table.rows.filter((r) => p.sizes.includes(r.size)).map((r) => (
                  <tr key={r.size} className={fit === r.size ? "on" : ""}>
                    <td><b>{sizeLabel(p.fit, r.size)}</b>{r.market ? <em>{r.market}</em> : null}</td>
                    <td>{r.min}–{r.max}″</td>
                    <td>{r.extra}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="m-fine">{t("Market “No.” labels differ between sellers, so we size by inches.", "बाज़ार के नंबर अलग होते हैं, इसलिए हम इंच से नापते हैं।")}</p>
            <button className="m-btn ghost block" onClick={() => { setGuide(false); setAddT(true); }}><Icon name="ruler" size={16} /> {s.active ? t("Re-measure my Thakurji", "फिर से नापें") : t("Save my Thakurji’s height", "ऊँचाई सहेजें")}</button>
          </>
        )}
      </Sheet>
      <Sheet open={addT} onClose={() => setAddT(false)} title={t("Your Thakurji", "आपके ठाकुर जी")} tall>
        <ThakurjiForm initial={s.active ?? undefined} onDone={(tj) => { s.setActive(tj.id); setAddT(false); const f = fitsThakurji(p, tj); setSize(f); s.notify(f ? t(`Size ${f} selected`, `नाप ${f} चुना`) : t("Saved", "सहेजा")); }} />
      </Sheet>
    </div>
  );
}
