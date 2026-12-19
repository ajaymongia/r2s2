"use client";
/* Website versions of the account pieces: address form and book, and the sign-in gate guests see. */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useStore, type Address } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { usePin } from "@/lib/usePin";
import { addrFull, fmtPhone } from "@/lib/address";

const EMPTY: Omit<Address, "id"> = { kind: "Home", name: "", phone: "", line1: "", area: "", city: "", state: "", pin: "" };
const KIND_ICON = { Home: "home", Work: "box", Other: "pin" } as const;

/** Add or edit an address. In India the PIN fills in the city and state. */
export function AddressForm({ initial, onDone, onCancel, cancelLabel, submitLabel }: {
  initial?: Address; onDone: (a: Address) => void; onCancel?: () => void; cancelLabel?: string; submitLabel?: string;
}) {
  const s = useStore();
  const [a, setA] = useState<Omit<Address, "id"> & { id?: string }>(initial ?? { ...EMPTY, name: s.user?.name ?? "", phone: s.user ? fmtPhone(s.user.phone) : "" });
  const [touched, setTouched] = useState(false);
  const india = s.currency === "INR";
  const ok = {
    name: a.name.trim().length > 1,
    phone: a.phone.replace(/\D/g, "").length >= 10,
    line1: a.line1.trim().length > 2,
    pin: india ? /^\d{6}$/.test(a.pin) : a.pin.trim().length >= 3,
    city: a.city.trim().length > 1,
  };
  const valid = Object.values(ok).every(Boolean);
  const bad = (k: keyof typeof ok) => (touched && !ok[k] ? " bad" : "");
  const f = (k: keyof typeof a) => (e: React.ChangeEvent<HTMLInputElement>) => setA((x) => ({ ...x, [k]: e.target.value }));

  const pinq = usePin(a.pin, india);
  const auto = useRef({ city: "", state: "" });
  useEffect(() => {
    if (pinq.status !== "found" || !pinq.info) return;
    const info = pinq.info;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fill city and state from the PIN unless the person typed their own
    setA((x) => ({ ...x, city: !x.city || x.city === auto.current.city ? info.city : x.city, state: !x.state || x.state === auto.current.state ? info.state : x.state }));
    auto.current = info;
  }, [pinq.status, pinq.info]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (valid) onDone(s.saveAddress(a));
  };

  return (
    <form className="wa-form" onSubmit={submit} noValidate>
      <div className="wa-kinds" role="radiogroup" aria-label="Save as">
        {(["Home", "Work", "Other"] as const).map((k) => (
          <button type="button" key={k} role="radio" aria-checked={a.kind === k} className={a.kind === k ? "on" : ""} onClick={() => setA((x) => ({ ...x, kind: k }))}>
            <Icon name={KIND_ICON[k]} size={16} />{k}
          </button>
        ))}
      </div>
      <div className="wa-grid">
        <label className={"fld" + bad("name")}><span>Full name</span><input value={a.name} onChange={f("name")} autoComplete="name" /></label>
        <label className={"fld" + bad("phone")}><span>Mobile number</span><input value={a.phone} onChange={f("phone")} inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" /></label>
        <label className={"fld wide" + bad("line1")}><span>House, building, street</span><input value={a.line1} onChange={f("line1")} autoComplete="address-line1" /></label>
        <div className={"fld wa-pin" + bad("pin")}>
          <label htmlFor="wa-pin"><span>{india ? "PIN code" : "Postcode"}</span></label>
          <span className="wa-pin-row">
            <input id="wa-pin" value={a.pin} maxLength={india ? 6 : 10} inputMode={india ? "numeric" : "text"} autoComplete="postal-code" placeholder={india ? "6-digit PIN" : ""}
              onChange={(e) => setA((x) => ({ ...x, pin: india ? e.target.value.replace(/\D/g, "").slice(0, 6) : e.target.value }))} />
            {pinq.status === "loading" && <i className="wa-pin-st"><span className="wa-spin" />Finding</i>}
            {pinq.status === "found" && <i className="wa-pin-st ok"><Icon name="check" size={14} stroke={2.4} />{pinq.info!.city}</i>}
          </span>
          {india && <em className={"wa-hint" + (pinq.status === "missing" ? " warn" : "")}>{pinq.status === "missing" ? "We couldn’t find this PIN. Please type the city and state." : "City and state fill in from the PIN"}</em>}
        </div>
        <label className={"fld" + bad("city")}><span>City / district</span><input value={a.city} onChange={f("city")} autoComplete="address-level2" /></label>
        <label className="fld"><span>State</span><input value={a.state} onChange={f("state")} autoComplete="address-level1" /></label>
        <label className="fld wide"><span>Area or landmark <i>optional</i></span><input value={a.area} onChange={f("area")} autoComplete="address-line2" /></label>
      </div>
      {pinq.status === "found" && pinq.info!.areas.length > 1 && (
        <div className="wa-areas" aria-label="Areas in this PIN">
          <span>Areas in {a.pin}</span>
          {pinq.info!.areas.map((x) => <button type="button" key={x} className={a.area === x ? "on" : ""} onClick={() => setA((y) => ({ ...y, area: x }))}>{x}</button>)}
        </div>
      )}
      {touched && !valid && <p className="wa-err" role="alert">Please fill the highlighted fields.</p>}
      <div className="wa-actions">
        <button className="btn btn-kumkum" type="submit">{submitLabel ?? "Save address"}</button>
        {onCancel && <button className="btn btn-line" type="button" onClick={onCancel}>{cancelLabel ?? "Cancel"}</button>}
      </div>
    </form>
  );
}

/** Saved addresses as cards. pick: choose where this order goes. manage: edit and remove. */
export function AddressBook({ pick, manage, onPicked }: { pick?: boolean; manage?: boolean; onPicked?: (a: Address) => void }) {
  const s = useStore();
  const [edit, setEdit] = useState<null | "new" | Address>(null);
  const showForm = edit || (s.ready && s.addresses.length === 0);

  if (showForm) {
    return (
      <div className="wa-book-form">
        <h3>{edit && edit !== "new" ? "Edit address" : "Add a new address"}</h3>
        <AddressForm initial={edit && edit !== "new" ? edit : undefined}
          onDone={(a) => { setEdit(null); s.setAddress(a.id); s.notify("Address saved"); onPicked?.(a); }}
          onCancel={s.addresses.length ? () => setEdit(null) : undefined} />
      </div>
    );
  }
  return (
    <div className="wa-book">
      {s.addresses.map((a) => {
        const on = s.address?.id === a.id;
        const body = (
          <>
            <span className="wa-addr-top">
              <span className="wa-addr-kind"><Icon name={KIND_ICON[a.kind]} size={16} />{a.kind}</span>
              {on && <span className="wa-tag">{pick ? "Delivering here" : "Default"}</span>}
            </span>
            <b>{a.name}</b>
            <span className="wa-addr-line">{addrFull(a)}</span>
            <span className="wa-addr-ph">{fmtPhone(a.phone)}</span>
          </>
        );
        return (
          <div key={a.id} className={"wa-addr" + (on ? " on" : "")}>
            {pick ? (
              <label className="wa-addr-pick">
                <input type="radio" name="wa-addr" checked={on} onChange={() => { s.setAddress(a.id); onPicked?.(a); }} />
                <span className="wa-radio" aria-hidden />
                <span className="wa-addr-body">{body}</span>
              </label>
            ) : <div className="wa-addr-body">{body}</div>}
            {(manage || pick) && (
              <div className="wa-addr-tools">
                <button type="button" onClick={() => setEdit(a)}>Edit</button>
                {manage && !on && <button type="button" onClick={() => s.setAddress(a.id)}>Make default</button>}
                {manage && <button type="button" onClick={() => { s.removeAddress(a.id); s.notify("Address removed"); }}>Remove</button>}
              </div>
            )}
          </div>
        );
      })}
      <button type="button" className="wa-addr wa-addr-add" onClick={() => setEdit("new")}>
        <Icon name="plus" size={22} /><b>Add a new address</b><span>Home, work or family</span>
      </button>
    </div>
  );
}

/** What a guest sees where their own orders, addresses or payments would be. */
export function SignInGate({ title, text, next, icon = "lock" }: { title: string; text: string; next: string; icon?: string }) {
  return (
    <div className="wa-gate">
      <span className="wa-gate-ico"><Icon name={icon} size={28} /></span>
      <h2>{title}</h2>
      <p>{text}</p>
      <Link href={`/login?next=${encodeURIComponent(next)}`} className="btn btn-kumkum">Login or sign up <Icon name="arrowRight" size={18} /></Link>
    </div>
  );
}
