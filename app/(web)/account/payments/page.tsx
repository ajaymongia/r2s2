"use client";
import { useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";

export default function PaymentsPage() {
  const s = useStore();
  const [upi, setUpi] = useState("");
  const ok = /^[\w.-]{2,}@[a-z][a-z0-9]{1,}$/i.test(upi.trim());
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ok) return;
    s.addUpi(upi.trim().toLowerCase()); setUpi(""); s.notify("UPI ID saved");
  };
  return (
    <>
      <header className="acw-head"><h1>Payment methods</h1><p>Saved UPI IDs show up at checkout, so paying takes one tap.</p></header>
      <section className="acw-card">
        <h2>UPI IDs</h2>
        {s.upi.length ? (
          <ul className="acw-upi">
            {s.upi.map((u) => (
              <li key={u}><span className="acw-upi-ico"><Icon name="upi" size={20} /></span><b>{u}</b><button type="button" onClick={() => { s.removeUpi(u); s.notify("UPI ID removed"); }}>Remove</button></li>
            ))}
          </ul>
        ) : <p className="acw-muted">No UPI IDs saved yet.</p>}
        <form className="acw-upi-add" onSubmit={add}>
          <label className="fld"><span>Add a UPI ID</span><input value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="name@bank" autoCapitalize="off" autoCorrect="off" spellCheck={false} /></label>
          <button className="btn btn-kumkum" disabled={!ok}>Save</button>
        </form>
      </section>
      <section className="acw-card acw-note">
        <Icon name="lock" size={20} />
        <p><b>Cards and net banking</b>Enter card details when you pay. R2S2 never stores card numbers.</p>
      </section>
    </>
  );
}
