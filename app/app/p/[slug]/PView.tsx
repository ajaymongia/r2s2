"use client";
import { burstFrom } from "@/components/motion/petals";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { SIZE_TABLES, bySlug, sizeLabel } from "@/lib/catalog";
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
  const [size, setSize] = useState<string | null>(p.fit === "free" ? null : fit ?? null);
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
      return;
    }
    s.add(p.slug, size ?? undefined, color, 1);
    burstFrom(e?.currentTarget, { host: device(), count: 28, power: 10 });
    setAdded(true);
    setTimeout(() => setAdded(false), 3200);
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
  const pairs = (p.pairsWith ?? []).map((x) => bySlug(x)).filter((x): x is NonNullable<typeof x> => !!x);

  return (
    <div className="m-pdp">
      <div className="m-pdp-hero">
        <div className="m-pdp-track" ref={track} onScroll={onScroll}>
          {p.images.map((src, k) => (
            <div key={src} className="m-pdp-slide"><div className="m-pdp-par" data-parallax="0.16"><Image src={src} alt={k === 0 ? p.name : ""} fill sizes="(max-width: 600px) 100vw, 430px" priority={k === 0} /></div></div>
          ))}
        </div>
        <div className="m-pdp-bar">
          <button className="m-glass" onClick={() => (history.length > 1 ? router.back() : router.push("/app/shop"))} aria-label="Back"><Icon name="arrowLeft" size={20} /></button>
          <span />
          <button className="m-glass" onClick={share} aria-label="Share"><Icon name="share" size={19} /></button>
          <button className={"m-glass" + (wished ? " on" : "")} onClick={(e) => { if (!wished) burstFrom(e.currentTarget, { host: device(), count: 12, power: 5, spread: 1.5, kinds: ["heart", "heart", "rose"] }); s.toggleWish(p.slug); }} aria-label={wished ? "Remove from saved" : "Save"}><Icon name="heart" size={19} fill={wished ? "currentColor" : "none"} /></button>
        </div>
        <div className="m-pdp-dots">{p.images.map((x, k) => <i key={x} className={k === img ? "on" : ""} />)}</div>
        <span className="m-pdp-ref"><Icon name="eye" size={14} /> {p.refIdol}</span>
      </div>

      <div className="m-pdp-body">
        <div className="m-pdp-meta">
          {p.badge && <span className="m-pill">{p.badge}</span>}
          <span className="m-pdp-rate"><Icon name="star" size={14} fill="currentColor" /> {p.rating} <em>· {p.reviews} {t("reviews", "समीक्षाएँ")}</em></span>
        </div>
        <h1>{p.name}</h1>
        <p className="m-pdp-hi deva">{p.hindi}</p>
        <div className="m-pdp-price"><b>{money(p.price, s.currency)}</b><span>{india ? t("incl. GST · or 3 × " + money(Math.ceil(p.price / 3), "INR") + " with UPI EMI", "GST सहित") : t("Duties and shipping included", "शुल्क सहित")}</span></div>
        <p className="m-pdp-tag">{p.tagline}</p>

        {p.fit !== "free" && (
          s.active ? (
            <div className={"m-fitbox" + (fit ? " ok" : "")}>
              <Icon name={fit ? "check" : "ruler"} size={18} stroke={fit ? 2.2 : 1.6} />
              <span>{fit ? <><b>{t(`Size ${sizeLabel(p.fit, fit)} fits ${s.active.name}`, `${sizeLabel(p.fit, fit)} ${s.active.name} के नाप का`)}</b>{t(`Based on ${s.active.heightIn}″. We picked it for you.`, `${s.active.heightIn}″ के आधार पर`)}</> : <><b>{t(`Not made for ${s.active.name}`, `${s.active.name} के लिए नहीं`)}</b>{t(`This is for ${p.refIdol.toLowerCase()}. Ask us to make one to measure.`, "नाप के अनुसार बनवाएँ")}</>}</span>
            </div>
          ) : (
            <button className="m-fitbox ask" onClick={() => setAddT(true)}>
              <Icon name="ruler" size={18} />
              <span><b>{t("Which size fits?", "कौन सा नाप?")}</b>{t("Add your Thakurji’s height once. We’ll pick the size everywhere.", "एक बार ऊँचाई जोड़ें।")}</span>
              <Icon name="chevronRight" size={18} />
            </button>
          )
        )}

        {p.colors && p.colors.length > 0 && (
          <div className="m-opt">
            <div className="m-opt-h"><span>{t("Colour", "रंग")}</span><b>{color}</b></div>
            <div className="m-colors">
              {p.colors.map((c) => (
                <button key={c.name} className={color === c.name ? "on" : ""} onClick={() => setColor(c.name)}><i style={{ background: c.hex }} />{c.name}</button>
              ))}
            </div>
          </div>
        )}

        {p.fit !== "free" && (
          <div className={"m-opt" + (shake ? " shake" : "")} ref={sizeRef}>
            <div className="m-opt-h"><span>{p.fit === "mukut" ? t("Mukut size", "मुकुट नाप") : t("Idol height", "मूर्ति की ऊँचाई")}</span><button onClick={() => setGuide(true)}><Icon name="ruler" size={14} /> {t("Size guide", "नाप गाइड")}</button></div>
            <div className="m-sizes">
              {p.sizes.map((x) => (
                <button key={x} className={(size === x ? "on" : "") + (fit === x ? " fits" : "")} onClick={() => setSize(x)} aria-pressed={size === x}>{sizeLabel(p.fit, x)}</button>
              ))}
            </div>
          </div>
        )}

        {p.madeToOrder && <p className="m-note"><Icon name="scissors" size={16} /> {t("Made to order. We send a photo of the cut panels on WhatsApp before stitching.", "ऑर्डर पर बनाया जाता है।")}</p>}

        <div className="m-deliver">
          <Icon name="truck" size={20} />
          <span><b>{t("Arrives by", "पहुँचेगा")} {eta.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</b>{intime ? t(`In time for ${intime.name}`, `${intime.hindi} से पहले`) : ""}</span>
        </div>
        <div className="m-promise-row">
          <span><Icon name="refresh" size={16} />{t("Fit Promise", "फ़िट वादा")}</span>
          <span><Icon name="video" size={16} />{t("Dispatch video", "डिस्पैच वीडियो")}</span>
          <span><Icon name="hand" size={16} />{t("Handmade", "हस्तनिर्मित")}</span>
        </div>

        <div className="m-seg tabs" role="tablist">
          {(["details", "karigar", "care"] as const).map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{{ details: t("Details", "विवरण"), karigar: t("Karigar", "कारीगर"), care: t("Care", "देखभाल") }[k]}</button>
          ))}
        </div>
        <div className="m-tabbody">
          {tab === "details" && (
            <>
              <p>{p.story}</p>
              <dl className="m-dl">
                <div><dt>{t("Fabric", "कपड़ा")}</dt><dd>{p.fabric}</dd></div>
                <div><dt>{t("Work", "काम")}</dt><dd>{p.work}</dd></div>
                <div><dt>{t("In the box", "बॉक्स में")}</dt><dd>{p.contents.join(", ")}</dd></div>
              </dl>
            </>
          )}
          {tab === "karigar" && (
            <div className="m-karigar">
              <span className="m-karigar-img"><Image src="/img/cr-hands.jpg" alt="" fill sizes="120px" /></span>
              <div>
                <b>{p.karigar.workshop}</b>
                <span>{p.karigar.lead} · {p.karigar.place}</span>
                <p>{p.karigar.craft}. {t(`About ${p.karigar.days} days of handwork.`, `लगभग ${p.karigar.days} दिन का हाथ का काम।`)}</p>
              </div>
            </div>
          )}
          {tab === "care" && <p>{p.care}</p>}
        </div>

        {reviews.length > 0 && (
          <section className="m-sec flush">
            <div className="m-sec-h"><h2>{t("From other homes", "अन्य घरों से")}</h2><span className="m-sec-note">★ {p.rating}</span></div>
            <div className="m-reviews">
              {reviews.map((r) => (
                <figure key={r.name} className="m-review">
                  <div><b>{r.title}</b><span>{"★".repeat(r.rating)}</span></div>
                  <blockquote>{r.body}</blockquote>
                  <figcaption>{r.name}, {r.place} · {r.size}{r.verified ? " · verified" : ""}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {pairs.length > 0 && (
          <section className="m-sec flush">
            <div className="m-sec-h"><h2>{t("Complete the shringar", "श्रृंगार पूरा करें")}</h2></div>
            <div className="m-rail">{pairs.map((x) => <MCard key={x.slug} p={x} w={146} />)}</div>
          </section>
        )}
      </div>

      <div className="m-buybar">
        <div className="m-buybar-price"><b>{money(p.price, s.currency)}</b><span>{size ? sizeLabel(p.fit, size) : p.fit === "free" ? t("Free size", "फ़्री साइज़") : t("Pick a size", "नाप चुनें")}{color ? ` · ${color}` : ""}</span></div>
        {added ? (
          <Link href="/app/bag" className="m-btn dark grow added"><Icon name="check" size={18} stroke={2.4} /> {t(`In bag (${s.count}) · View`, `बैग में (${s.count})`)}</Link>
        ) : (
          <button className="m-btn primary grow" onClick={add}><Icon name="bag" size={18} /> {t("Add to bag", "बैग में डालें")}</button>
        )}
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
