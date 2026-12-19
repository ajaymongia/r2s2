"use client";
import { useState } from "react";
import { useStore } from "@/components/Store";
import { fmtPhone } from "@/lib/address";

export default function ProfilePage() {
  const s = useStore();
  const [name, setName] = useState(s.user?.name ?? "");
  const [email, setEmail] = useState(s.user?.email ?? "");
  const emailOk = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!s.user || name.trim().length < 2 || !emailOk) return;
    s.signIn({ name: name.trim(), phone: s.user.phone, email: email || undefined });
    s.notify("Details saved");
  };
  return (
    <>
      <header className="acw-head"><h1>Profile</h1><p>Used on invoices and for order updates on WhatsApp.</p></header>
      <form className="acw-card acw-profile" onSubmit={save} noValidate>
        <label className="fld"><span>Full name</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
        <label className="fld"><span>Mobile number</span><input value={s.user ? fmtPhone(s.user.phone) : ""} readOnly disabled /><em className="acw-muted">To use another number, sign out and log in with it.</em></label>
        <label className={"fld" + (emailOk ? "" : " bad")}><span>Email for invoices <i>optional</i></span><input value={email} onChange={(e) => setEmail(e.target.value.trim())} inputMode="email" autoComplete="email" /></label>
        <div><button className="btn btn-kumkum" disabled={name.trim().length < 2 || !emailOk}>Save changes</button></div>
      </form>
    </>
  );
}
