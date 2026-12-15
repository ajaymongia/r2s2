"use client";
import { useState } from "react";
import { Icon } from "@/components/Icon";

export function OptIn() {
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);
  const valid = /^[+\d][\d\s-]{7,}$/.test(phone.trim());
  return (
    <form className="optin" onSubmit={(e) => { e.preventDefault(); if (valid) setDone(true); }}>
      {done ? (
        <p className="optin-done"><Icon name="check" stroke={2} /> Done. You will get a message a week before each festival’s order-by date. Reply STOP to leave.</p>
      ) : (
        <>
          <label className="optin-field">
            <span className="sr">WhatsApp number</span>
            <span className="optin-cc">+91</span>
            <input inputMode="tel" placeholder="WhatsApp number" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <button className="btn btn-light" disabled={!valid}>Remind me</button>
        </>
      )}
    </form>
  );
}
