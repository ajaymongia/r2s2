"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { PRODUCTS, type DeityId } from "@/lib/catalog";
import { findSize, type FitForm } from "@/lib/sizing";

type Form = Exclude<FitForm, "mukut">;
const FORMS: { form: Form; label: string; deity: DeityId; img: string; range: [number, number, number] }[] = [
  { form: "seated", label: "Laddu Gopal", deity: "laddu-gopal", img: "/img/p/grishma-mulmul-jhabla.jpg", range: [1.5, 12.5, 3.8] },
  { form: "standing", label: "Radha Krishna", deity: "radha-krishna", img: "/img/p/yugal-rajsi-tissue-set.jpg", range: [5, 26, 12] },
  { form: "devi", label: "Mata Rani", deity: "devi", img: "/img/p/devi-banarasi-tissue-lehenga.jpg", range: [5, 27, 12] },
];

/* Homepage size finder. The idol on the left is drawn to scale against an inch ruler,
   so changing the height visibly grows or shrinks it. Same sizing rules as the size guide. */
export function Finder() {
  const { saveThakurji, notify, active, ready } = useStore();
  const [form, setForm] = useState<Form>("seated");
  const meta = FORMS.find((f) => f.form === form)!;
  const [min, max] = meta.range;
  const [h, setH] = useState(meta.range[2]);

  // start from the saved Thakurji once the store has loaded
  useEffect(() => {
    if (ready && active) { setForm(active.fit as Form); setH(active.heightIn); }
  }, [ready, active]);

  const res = useMemo(() => findSize(form, h), [form, h]);
  const fitCount = useMemo(() => (res.row ? PRODUCTS.filter((p) => (p.fit === form && p.sizes.includes(res.row!.size)) || p.fit === "free").length : 0), [res, form]);

  const step = (d: number) => setH((v) => Math.min(max, Math.max(min, Math.round((v + d) * 10) / 10)));
  const pick = (f: Form) => { setForm(f); setH(FORMS.find((x) => x.form === f)!.range[2]); };
  const save = () => {
    saveThakurji({ deity: meta.deity, name: meta.label, fit: form, heightIn: h });
    notify(`Saved: ${meta.label}, ${h.toFixed(1)}″. We will show only what fits.`);
  };

  const scaleMax = Math.ceil(max);
  const pct = (h / scaleMax) * 100;
  const ticks = Array.from({ length: scaleMax + 1 }, (_, k) => k);
  const label = scaleMax > 14 ? 2 : 1;

  return (
    <section className="fd" aria-labelledby="fd-h">
      <div className="fd-stage" aria-hidden>
        <div className="fd-ruler">
          {ticks.map((k) => (
            <span key={k} className={k % label === 0 ? "maj" : ""} style={{ bottom: `${(k / scaleMax) * 100}%` }}>{k % label === 0 && k > 0 ? `${k}″` : ""}</span>
          ))}
        </div>
        <div className="fd-area">
          <div className="fd-idol" style={{ height: `${pct}%` }}>
            <Image key={meta.img} src={meta.img} alt="" fill sizes="(max-width: 900px) 60vw, 30vw" />
          </div>
          <div className="fd-mark" style={{ bottom: `${pct}%` }}><b>{h.toFixed(1)}″</b></div>
          <span className="fd-base">Base</span>
        </div>
      </div>

      <div className="fd-tool">
        <p className="eyebrow">Measure your Thakurji</p>
        <h2 id="fd-h">Find the size in inches</h2>
        <p className="fd-sub">Measure from the base to the top of the head. Leave out the crown.</p>

        <div className="fd-forms" role="tablist" aria-label="Thakurji">
          {FORMS.map((f) => (
            <button key={f.form} role="tab" aria-selected={form === f.form} className={form === f.form ? "on" : ""} onClick={() => pick(f.form)}>{f.label}</button>
          ))}
        </div>

        <div className="fd-num">
          <button aria-label="Shorter" onClick={() => step(-0.1)}><Icon name="minus" /></button>
          <output aria-live="polite">{h.toFixed(1)}<small>inches</small></output>
          <button aria-label="Taller" onClick={() => step(0.1)}><Icon name="plus" /></button>
        </div>
        <input type="range" className="fd-range" min={min} max={max} step={0.1} value={h} onChange={(e) => setH(Number(e.target.value))} aria-label="Idol height in inches" style={{ ["--p" as string]: `${((h - min) / (max - min)) * 100}%` }} />

        <div className="fd-result" aria-live="polite">
          {res.row ? (
            <>
              <div className="fd-size"><span>Your size</span><b>{res.row.size}″</b></div>
              <p>Fits {res.row.min}–{res.row.max}″{res.row.market ? ` · sold elsewhere as ${res.row.market}` : ""}. {fitCount} pieces fit.</p>
            </>
          ) : (
            <><div className="fd-size"><span>Made to measure</span></div><p>{res.advice}</p></>
          )}
        </div>

        <div className="fd-actions">
          {res.row ? (
            <>
              <Link className="btn btn-kumkum" href={`/collections/all?fit=${form}&size=${res.row.size}`}>Show what fits <Icon name="arrowRight" size={18} /></Link>
              <button className="btn btn-line" onClick={save}>Save as my Thakurji</button>
            </>
          ) : (
            <a className="btn btn-line" href="#" onClick={(e) => e.preventDefault()}><Icon name="chat" size={18} /> Photo check on WhatsApp</a>
          )}
        </div>
        <Link href="/size-guide" className="fd-guide">Full size guide and Fit Promise <Icon name="arrowRight" size={14} /></Link>
      </div>
    </section>
  );
}
