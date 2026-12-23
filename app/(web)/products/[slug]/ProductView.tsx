"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { rememberView } from "../../_components/Shop";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { LINES, SIZE_TABLES, priceFor, sizeLabel, sizeRow, type Product } from "@/lib/catalog";
import { money } from "@/lib/money";
import { sizeFor, type FitForm } from "@/lib/sizing";
import { SizeTool } from "../../_components/SizeTool";
import { flyToBag } from "@/components/motion/fly";
import { burstFrom } from "@/components/motion/petals";

const DAY = 86_400_000;
const fmt = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

export function ProductView({ p, festivals }: { p: Product; festivals: { name: string; date: string }[] }) {
  const { add, setBagOpen, notify, currency, wishlist, toggleWish, active, ready } = useStore();
  const [img, setImg] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [color, setColor] = useState(p.colors?.[0]?.name);
  const [size, setSize] = useState<string | undefined>(p.sizes.length === 1 || p.sizePrices ? p.sizes[0] : undefined);
  const [autoPicked, setAutoPicked] = useState(false);
  const [finder, setFinder] = useState(false);
  const [open, setOpen] = useState<string | null>("set");
  const [pin, setPin] = useState("");
  const [err, setErr] = useState(false);
  const [sticky, setSticky] = useState(false);
  const atc = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useEffect(() => { rememberView(p.slug); }, [p.slug]);
  const saved = wishlist.includes(p.slug);
  const fitsActive = ready && active ? sizeFor(p, active.fit, active.heightIn) : null;

  useEffect(() => {
    if (fitsActive && !size) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSize(fitsActive); setAutoPicked(true);
    }
  }, [fitsActive, size]);

  useEffect(() => {
    const el = atc.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const row = size ? sizeRow(p.fit, size) : undefined;
  const days = currency === "INR" ? (p.madeToOrder ? 14 : 4) : p.madeToOrder ? 18 : 8;
  const eta = new Date(Date.now() + days * DAY);
  const fest = festivals.find((f) => new Date(f.date + "T00:00:00").getTime() >= eta.getTime() - DAY);

  const addToBag = (e?: React.MouseEvent<HTMLButtonElement>) => {
    if (!size) { setErr(true); document.getElementById("size-block")?.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    add(p.slug, size, color);
    notify(`${p.name}, ${sizeLabel(p.fit, size)}, added`);
    burstFrom(e?.currentTarget, { count: 30, power: 10 });
    flyToBag(document.querySelector(".pdp-main"), p.images[img] ?? p.images[0]).then(() => setTimeout(() => setBagOpen(true), 160));
  };
  const buyNow = () => {
    if (!size) { setErr(true); document.getElementById("size-block")?.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    add(p.slug, size, color);
    router.push("/checkout");
  };
  const wish = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!saved) burstFrom(e.currentTarget, { count: 14, power: 6, spread: 1.4, kinds: ["heart", "heart", "rose"] });
    toggleWish(p.slug);
    notify(saved ? "Removed from saved" : "Saved for later");
  };

  const form: FitForm | null = p.fit === "free" ? null : p.fit;

  return (
    <>
      <section className="pdp">
        <div className={"pdp-gallery" + (p.images.length < 2 ? " single" : "")}>
          <div className="pdp-thumbs" role="tablist" aria-label="Photos">
            {p.images.map((src, k) => (
              <button key={src} role="tab" aria-selected={k === img} className={k === img ? "on" : ""} onClick={() => setImg(k)}>
                <Image src={src} alt="" fill sizes="80px" />
              </button>
            ))}
          </div>
          <div
            className={"pdp-main" + (zoom ? " zooming" : "")}
            onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }}
            onMouseLeave={() => setZoom(null)}
          >
            {p.images.map((src, k) => (
              <Image key={src} src={src} alt={k === 0 ? `${p.name} on a ${p.refIdol}` : ""} fill priority={k === 0} sizes="(max-width: 900px) 100vw, 50vw"
                className={"pdp-img" + (k === img ? " on" : "")}
                style={zoom && k === img ? { transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
            ))}
            {p.category === "poshak" && <span className="pdp-ref"><Icon name="ruler" size={14} /> Shown on a {p.refIdol}. Colour as it ships.</span>}
            {p.badge && <span className="pc-badge">{p.badge}</span>}
          </div>
          <div className="pdp-dots">{p.images.map((_, k) => <button key={k} aria-label={`Photo ${k + 1}`} className={k === img ? "on" : ""} onClick={() => setImg(k)} />)}</div>
        </div>

        <div className="pdp-info">
          <p className="eyebrow">{LINES[p.line].name} · {LINES[p.line].en}</p>
          <h1>{p.name}</h1>
          <p className="pdp-hindi deva">{p.hindi}</p>
          <a href="#reviews" className="pdp-rating">
            <span className="stars" style={{ ["--r" as string]: p.rating }} aria-hidden />
            <b>{p.rating.toFixed(1)}</b> · {p.reviews} reviews
          </a>
          <div className="pdp-price">
            <b>{money(priceFor(p, size), currency)}</b>
            <span>{currency === "INR" ? <>incl. GST</> : <>Duties and taxes paid · nothing due at the door</>}</span>
          </div>
          {!p.madeToOrder && currency === "INR" && <p className="stk"><i aria-hidden />In stock. Pay on delivery available</p>}
          <p className="pdp-tag">{p.tagline}.</p>

          {p.colors && p.colors.length > 0 && (
            <div className="opt">
              <div className="opt-h"><span>Colour</span><b>{color}</b></div>
              <div className="swatches">
                {p.colors.map((c) => (
                  <button key={c.name} className={c.name === color ? "on" : ""} aria-label={c.name} aria-pressed={c.name === color} onClick={() => setColor(c.name)}>
                    <i style={{ background: c.hex }} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {p.sizePrices && (
            <div className="opt" id="size-block">
              <div className="opt-h"><span>Bottle size</span></div>
              <div className="sizes">
                {p.sizes.map((s) => (
                  <button key={s} className={s === size ? "on" : ""} aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}

          {p.fit !== "free" && (
            <div className={"opt" + (err && !size ? " err" : "")} id="size-block">
              <div className="opt-h">
                <span>{p.fit === "mukut" ? "Idol height (we match the crown)" : "Idol height, base to head"}</span>
                <button className="opt-link" onClick={() => setFinder(true)}><Icon name="ruler" size={16} /> Find my size</button>
              </div>
              {ready && active && (
                <p className={"opt-fit" + (fitsActive ? " ok" : "")}>
                  {fitsActive
                    ? <><Icon name="check" size={15} stroke={2} /> {active.name} is {active.heightIn}″, so size {sizeLabel(p.fit, fitsActive)} {autoPicked && size === fitsActive ? "is selected" : "fits"}.</>
                    : <><Icon name="ruler" size={15} /> {active.name} ({active.heightIn}″) is not a {SIZE_TABLES[p.fit === "mukut" ? "mukut" : p.fit].short.toLowerCase()} fit. Choose a size or ask us.</>}
                </p>
              )}
              <div className="sizes">
                {p.sizes.map((s) => (
                  <button key={s} className={(s === size ? "on" : "") + (s === fitsActive ? " fits" : "")} aria-pressed={s === size} onClick={() => { setSize(s); setErr(false); setAutoPicked(false); }}>
                    {sizeLabel(p.fit, s)}
                  </button>
                ))}
              </div>
              {row ? (
                <p className="opt-detail">Fits {row.min}–{row.max}″{row.market ? ` · sold elsewhere as ${row.market}` : ""} · {SIZE_TABLES[p.fit === "mukut" ? "mukut" : p.fit].extraLabel.toLowerCase()} {row.extra}</p>
              ) : (
                <p className="opt-detail">{err ? "Choose a size first. Not sure? Use Find my size." : "Measure base to head, crown excluded."}</p>
              )}
            </div>
          )}

          {p.madeToOrder && (
            <p className="pdp-mto"><Icon name="scissors" size={18} /> Made to measure in about {p.karigar.days} days. We WhatsApp you a photo before the final stitching.</p>
          )}

          <div className="pdp-atc" ref={atc}>
            <button className="btn btn-kumkum buy" onClick={addToBag}>{p.madeToOrder ? "Order to measure" : "Add to bag"}, {money(priceFor(p, size), currency)}</button>
            <button className={"pdp-wish" + (saved ? " on" : "")} aria-pressed={saved} aria-label="Save" onClick={wish}>
              <Icon name="heart" size={20} fill={saved ? "currentColor" : "none"} />
            </button>
            {!p.madeToOrder && <button className="btn btn-line pdp-buy" onClick={buyNow}>Buy now</button>}
          </div>

          {p.fit !== "free" && (
            <a href="#" className="pdp-wa" onClick={(e) => e.preventDefault()}>
              <span className="pdp-wa-ico"><Icon name="camera" /></span>
              <span><b>Photo check on WhatsApp</b>Send a photo of your Thakurji beside a ruler. We confirm the size in about 15 minutes, 8 am to 9 pm.</span>
              <Icon name="chevronRight" size={18} />
            </a>
          )}

          <div className="pdp-deliver">
            <div className="pdp-deliver-row">
              <Icon name="truck" />
              <div>
                <b>{currency === "INR" ? `Arrives by ${fmt(eta)}` : `Express, arrives by ${fmt(eta)}`}</b>
                <span>{fest ? <>In time for {fest.name} ({new Date(fest.date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" })})</> : "Dispatched from Vrindavan"}</span>
              </div>
            </div>
            {currency === "INR" && (
              <form className="pdp-pin" onSubmit={(e) => e.preventDefault()}>
                <input inputMode="numeric" maxLength={6} placeholder="Check your pincode" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} aria-label="Pincode" />
                {pin.length === 6 && <span className="ok"><Icon name="check" size={14} stroke={2} /> Delivers to {pin}</span>}
              </form>
            )}
            <div className="pdp-deliver-row"><Icon name="refresh" /><div><b>Fit Promise</b><span>{p.madeToOrder ? "Wrong fit? We remake it, free." : "Free exchange on unused pieces within 10 days."}</span></div></div>
          </div>

          <div className="acc">
            {[
              { id: "set", t: "What is in the set", body: <ul>{p.contents.map((c) => <li key={c}>{c}</li>)}</ul> },
              { id: "fabric", t: "Fabric and work", body: <dl className="acc-dl"><div><dt>Fabric</dt><dd>{p.fabric}</dd></div><div><dt>Work</dt><dd>{p.work}</dd></div><div><dt>Leather</dt><dd>None, ever</dd></div></dl> },
              { id: "care", t: "Care", body: <p>{p.care}</p> },
              { id: "ship", t: "Shipping and exchanges", body: <p>India: 2–4 days for pieces in stock, free above ₹999. Abroad: express in 5–8 days to 30 countries, priced in your currency with duties paid. Pay on delivery is available in India for in-stock pieces. Packed in cloth: no divine images on packaging, ever.</p> },
            ].map((a) => (
              <div key={a.id} className={"acc-item" + (open === a.id ? " open" : "")}>
                <button aria-expanded={open === a.id} onClick={() => setOpen(open === a.id ? null : a.id)}>{a.t}<Icon name="plus" size={18} /></button>
                <div className="acc-body">{a.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={"pdp-sticky" + (sticky ? " on" : "")} aria-hidden={!sticky}>
        <div className="pdp-sticky-in">
          <span className="pdp-sticky-img"><Image src={p.images[0]} alt="" fill sizes="48px" /></span>
          <span className="pdp-sticky-name"><b>{p.name}</b>{size ? sizeLabel(p.fit, size) : "Choose a size"}{color ? ` · ${color}` : ""}</span>
          <b className="pdp-sticky-price">{money(priceFor(p, size), currency)}</b>
          <button className="btn btn-kumkum buy" onClick={addToBag} tabIndex={sticky ? 0 : -1}>Add to bag</button>
        </div>
      </div>

      <div className={"w-bag" + (finder ? " open" : "")} aria-hidden={!finder}>
        <div className="w-drawer-scrim" onClick={() => setFinder(false)} />
        <aside className="w-bag-panel finder-panel" role="dialog" aria-label="Find my size">
          <div className="w-bag-head"><h2>Find my size</h2><button className="w-ico" aria-label="Close" onClick={() => setFinder(false)}><Icon name="close" /></button></div>
          <div className="finder-panel-body">
            {form && finder && <SizeTool variant="compact" form={form} onPick={(s) => { setSize(p.sizes.includes(s) ? s : size); setErr(false); setFinder(false); notify(p.sizes.includes(s) ? `Size ${s} selected` : `Size ${s} is not made in this design`); }} />}
            <Link href="/size-guide" className="link-arrow">Full guide and size tables <Icon name="arrowRight" size={16} /></Link>
          </div>
        </aside>
      </div>
    </>
  );
}
