"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { PRODUCTS, SIZE_TABLES, type DeityId } from "@/lib/catalog";
import { findSize, type FitForm } from "@/lib/sizing";

const FORMS: { form: FitForm; label: string; deity: DeityId; hint: string }[] = [
  { form: "seated", label: "Laddu Gopal", deity: "laddu-gopal", hint: "Seated" },
  { form: "standing", label: "Radha Krishna", deity: "radha-krishna", hint: "Standing" },
  { form: "devi", label: "Mata Rani", deity: "devi", hint: "Devi" },
];
const RANGE: Record<FitForm, [number, number, number]> = { seated: [1.5, 12.5, 3.8], standing: [5, 26, 12], devi: [5, 27, 12], mukut: [1.5, 12.5, 4] };

export function SizeTool({ variant = "band", form: fixed, onPick }: { variant?: "band" | "page" | "compact"; form?: FitForm; onPick?: (size: string) => void }) {
  const { saveThakurji, notify, active } = useStore();
  const [form, setForm] = useState<FitForm>(fixed ?? (active?.fit as FitForm) ?? "seated");
  const [h, setH] = useState<number>(active && (!fixed || fixed === active.fit) ? active.heightIn : RANGE[fixed ?? "seated"][2]);
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [min, max] = RANGE[form];
  const res = useMemo(() => findSize(form, h), [form, h]);
  const fitCount = useMemo(() => (res.row ? PRODUCTS.filter((p) => (p.fit === form && p.sizes.includes(res.row!.size)) || p.fit === "free").length : 0), [res, form]);
  const meta = FORMS.find((f) => f.form === form);

  const show = unit === "in" ? h.toFixed(1) : (h * 2.54).toFixed(1);
  const step = (d: number) => setH((v) => Math.min(max, Math.max(min, Math.round((v + d) * 10) / 10)));
  const switchForm = (f: FitForm) => { setForm(f); setH(RANGE[f][2]); };

  const save = () => {
    if (!meta) return;
    saveThakurji({ deity: meta.deity, name: meta.label, fit: form as "seated" | "standing" | "devi", heightIn: h });
    notify(`Saved: ${meta.label}, ${h.toFixed(1)}″. We will show only what fits.`);
  };

  return (
    <div className={"st st-" + variant}>
      {!fixed && (
        <div className="st-forms" role="tablist" aria-label="Thakurji form">
          {FORMS.map((f) => (
            <button key={f.form} role="tab" aria-selected={form === f.form} className={form === f.form ? "on" : ""} onClick={() => switchForm(f.form)}>
              <b>{f.label}</b><span>{f.hint}</span>
            </button>
          ))}
        </div>
      )}
      <div className="st-body">
        <div className="st-input">
          <div className="st-label">
            <span>Height, base to head</span>
            <div className="st-unit" role="group" aria-label="Unit">
              <button className={unit === "in" ? "on" : ""} onClick={() => setUnit("in")}>in</button>
              <button className={unit === "cm" ? "on" : ""} onClick={() => setUnit("cm")}>cm</button>
            </div>
          </div>
          <div className="st-num">
            <button aria-label="Shorter" onClick={() => step(-0.1)}><Icon name="minus" /></button>
            <output aria-live="polite"><span>{show}</span><small>{unit === "in" ? "inches" : "cm"}</small></output>
            <button aria-label="Taller" onClick={() => step(0.1)}><Icon name="plus" /></button>
          </div>
          <input type="range" min={min} max={max} step={0.1} value={h} onChange={(e) => setH(Number(e.target.value))} aria-label="Idol height in inches" className="st-range" style={{ ["--p" as string]: `${((h - min) / (max - min)) * 100}%` }} />
          <div className="st-ticks">{SIZE_TABLES[form].rows.map((r) => <span key={r.size} style={{ left: `${((r.min - min) / (max - min)) * 100}%` }}>{r.size}</span>)}</div>
          <p className="st-how"><Icon name="ruler" size={16} /> {SIZE_TABLES[form].measure}.</p>
        </div>
        <div className="st-result" aria-live="polite">
          {res.row ? (
            <>
              <span className="st-r-eyebrow">Your size</span>
              <div className="st-r-size">{res.row.size}<small>″</small></div>
              <dl className="st-r-dl">
                <div><dt>Fits</dt><dd>{res.row.min}–{res.row.max}″</dd></div>
                {res.row.market && <div><dt>Market label</dt><dd>{res.row.market}</dd></div>}
                <div><dt>{SIZE_TABLES[form].extraLabel}</dt><dd>{res.row.extra}</dd></div>
              </dl>
              <p className="st-r-advice">{res.advice}</p>
              {onPick ? (
                <button className="btn btn-kumkum btn-block" onClick={() => onPick(res.row!.size)}>Choose size {res.row.size}″</button>
              ) : (
                <div className="st-r-actions">
                  <button className="btn btn-kumkum" onClick={save}>Save as my Thakurji</button>
                  <Link className="btn btn-line" href={`/collections/all?fit=${form}&size=${res.row.size}`}>Show the {fitCount} pieces that fit</Link>
                </div>
              )}
            </>
          ) : (
            <>
              <span className="st-r-eyebrow">Made to measure</span>
              <p className="st-r-advice">{res.advice}</p>
              <a className="btn btn-line" href="#" onClick={(e) => e.preventDefault()}><Icon name="chat" size={18} /> Photo check on WhatsApp</a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
