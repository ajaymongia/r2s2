"use client";
import { useEffect, useRef, useState } from "react";
import { usePin } from "./usePin";
import { useStore, type Address } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { useT } from "./ui";

/** One line for headers and lists: "Gandhi Nagar, Jaipur 302015". */
export const addrShort = (a: Address) => [a.area || a.line1, [a.city, a.pin].filter(Boolean).join(" ")].filter(Boolean).join(", ");
export const addrFull = (a: Address) => [a.line1, a.area, a.city, a.state, a.pin].filter(Boolean).join(", ");

const EMPTY: Omit<Address, "id"> = { kind: "Home", name: "", phone: "", line1: "", area: "", city: "", state: "", pin: "" };

/** Add or edit an address. Indian PIN codes are six digits; phone numbers ten. */
export function AddressForm({ initial, onDone, onCancel, cancelLabel }: { initial?: Address; onDone: (a: Address) => void; onCancel?: () => void; cancelLabel?: string }) {
  const s = useStore();
  const t = useT();
  const [a, setA] = useState<Omit<Address, "id"> & { id?: string }>(initial ?? { ...EMPTY, name: s.user?.name ?? "", phone: s.user?.phone ?? "" });
  const [touched, setTouched] = useState(false);
  const india = s.currency === "INR";
  const digits = a.phone.replace(/\D/g, "");
  const ok = {
    name: a.name.trim().length > 1,
    phone: digits.length >= 10,
    pin: india ? /^\d{6}$/.test(a.pin) : a.pin.trim().length >= 3,
    line1: a.line1.trim().length > 2,
    city: a.city.trim().length > 1,
  };
  const valid = Object.values(ok).every(Boolean);
  const f = (k: keyof typeof a) => (e: React.ChangeEvent<HTMLInputElement>) => setA((x) => ({ ...x, [k]: e.target.value }));
  const bad = (k: keyof typeof ok) => (touched && !ok[k] ? " bad" : "");
  const pinq = usePin(a.pin, india);
  const auto = useRef<{ city: string; state: string }>({ city: "", state: "" });
  useEffect(() => {
    if (pinq.status === "found" && pinq.info) setA((x) => ({ ...x, city: !x.city || x.city === auto.current.city ? pinq.info!.city : x.city, state: !x.state || x.state === auto.current.state ? pinq.info!.state : x.state })); auto.current = pinq.info!;
  }, [pinq.status, pinq.info]);
  const save = () => {
    setTouched(true);
    if (!valid) return;
    onDone(s.saveAddress(a));
  };

  return (
    <div className="ad-form">
      <div className="ad-kinds" role="radiogroup" aria-label={t("Save as", "किस रूप में")}>
        {(["Home", "Work", "Other"] as const).map((k) => (
          <button key={k} role="radio" aria-checked={a.kind === k} className={a.kind === k ? "on" : ""} onClick={() => setA((x) => ({ ...x, kind: k }))}>
            <Icon name={k === "Home" ? "home" : k === "Work" ? "box" : "pin"} size={15} />{k}
          </button>
        ))}
      </div>
      <label className={"ad-f" + bad("name")}><span>{t("Full name", "पूरा नाम")}</span><input value={a.name} onChange={f("name")} autoComplete="name" /></label>
      <label className={"ad-f" + bad("phone")}><span>{t("Mobile number", "मोबाइल नंबर")}</span><input value={a.phone} onChange={f("phone")} inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" /></label>
      <label className={"ad-f" + bad("line1")}><span>{t("House, building, street", "मकान, गली")}</span><input value={a.line1} onChange={f("line1")} autoComplete="address-line1" /></label>
      <div className={"ad-f ad-pin" + bad("pin")}>
        <label htmlFor="ad-pin"><span>{india ? t("PIN code", "पिन कोड") : t("Postcode", "पोस्टकोड")}</span></label>
        <span className="ad-pin-row">
          <input id="ad-pin" value={a.pin} onChange={(e) => setA((x) => ({ ...x, pin: india ? e.target.value.replace(/\D/g, "").slice(0, 6) : e.target.value }))} inputMode={india ? "numeric" : "text"} maxLength={india ? 6 : 10} autoComplete="postal-code" placeholder={india ? t("6-digit PIN", "6 अंकों का पिन") : ""} />
          {pinq.status === "loading" && <i className="ad-pin-st"><span className="ad-spin" />{t("Finding…", "खोज रहे…")}</i>}
          {pinq.status === "found" && <i className="ad-pin-st ok"><Icon name="check" size={14} stroke={2.4} />{pinq.info!.city}</i>}
        </span>
        {pinq.status === "missing" && <em className="ad-hint">{t("We couldn’t find this PIN. Please type the city and state.", "यह पिन नहीं मिला, शहर और राज्य लिखें।")}</em>}
        {pinq.status === "idle" && india && <em className="ad-hint">{t("City and state fill in from the PIN", "पिन से शहर और राज्य अपने-आप भरेंगे")}</em>}
      </div>
      <div className="ad-two">
        <label className={"ad-f" + bad("city")}><span>{t("City / district", "शहर / ज़िला")}</span><input value={a.city} onChange={f("city")} autoComplete="address-level2" /></label>
        <label className="ad-f"><span>{t("State", "राज्य")}</span><input value={a.state} onChange={f("state")} autoComplete="address-level1" /></label>
      </div>
      <label className="ad-f"><span>{t("Area or landmark", "क्षेत्र या लैंडमार्क")}</span><input value={a.area} onChange={f("area")} autoComplete="address-line2" /></label>
      {pinq.status === "found" && pinq.info!.areas.length > 1 && (
        <div className="ad-areas" aria-label={t("Areas in this PIN", "इस पिन के क्षेत्र")}>
          {pinq.info!.areas.map((x) => <button key={x} type="button" className={a.area === x ? "on" : ""} onClick={() => setA((y) => ({ ...y, area: x }))}>{x}</button>)}
        </div>
      )}
      {touched && !valid && <p className="ad-err">{t("Please fill the highlighted fields.", "लाल वाले खाने भरें।")}</p>}
      <div className="ad-actions">
        {onCancel && <button className="m-btn ghost grow" onClick={onCancel}>{cancelLabel ?? t("Cancel", "रद्द करें")}</button>}
        <button className="m-btn primary grow" onClick={save}>{t("Save address", "पता सहेजें")}</button>
      </div>
    </div>
  );
}

/** Pick where to deliver: saved addresses first, then add a new one. */
export function AddressPicker({ onPicked, manage }: { onPicked?: () => void; manage?: boolean }) {
  const s = useStore();
  const t = useT();
  const [edit, setEdit] = useState<null | "new" | Address>(s.addresses.length ? null : "new");
  if (edit) return <AddressForm initial={edit === "new" ? undefined : edit} onDone={() => { setEdit(null); onPicked?.(); }} onCancel={s.addresses.length ? () => setEdit(null) : undefined} />;
  return (
    <div className="ad-list">
      {s.addresses.map((a) => {
        const on = s.address?.id === a.id;
        return (
          <div key={a.id} className={"ad-item" + (on ? " on" : "")}>
            <button className="ad-pick" onClick={() => { s.setAddress(a.id); onPicked?.(); }}>
              <span className="ad-ico"><Icon name={a.kind === "Home" ? "home" : a.kind === "Work" ? "box" : "pin"} size={18} /></span>
              <span className="ad-txt"><b>{a.kind}{on && <i>{t("Delivering here", "यहाँ डिलीवरी")}</i>}</b><em>{a.name} · {a.phone}</em><span>{addrFull(a)}</span></span>
              {on && <Icon name="check" size={20} stroke={2.4} />}
            </button>
            {manage && (
              <span className="ad-tools">
                <button onClick={() => setEdit(a)}>{t("Edit", "बदलें")}</button>
                <button onClick={() => { s.removeAddress(a.id); s.notify(t("Address removed", "पता हटाया")); }}>{t("Remove", "हटाएँ")}</button>
              </span>
            )}
          </div>
        );
      })}
      <button className="ad-add" onClick={() => setEdit("new")}><Icon name="plus" size={18} />{t("Add a new address", "नया पता जोड़ें")}</button>
    </div>
  );
}
