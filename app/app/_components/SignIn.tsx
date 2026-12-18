"use client";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { useT } from "./ui";

/** Phone → one-time code → (new users) name. In this prototype no SMS is sent: any six digits sign you in. */
export function SignIn({ onDone }: { onDone: () => void }) {
  const s = useStore();
  const t = useT();
  const [step, setStep] = useState<"phone" | "otp" | "name">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [secs, setSecs] = useState(30);
  const otpRef = useRef<HTMLInputElement>(null);
  const digits = phone.replace(/\D/g, "").slice(0, 10);
  const phoneOk = /^[6-9]\d{9}$/.test(digits);

  useEffect(() => {
    if (step !== "otp") return;
    setOtp("");
    const f = setTimeout(() => otpRef.current?.focus(), 250);
    const id = setInterval(() => setSecs((x) => Math.max(0, x - 1)), 1000);
    return () => { clearTimeout(f); clearInterval(id); };
  }, [step]);

  const finish = (n: string) => {
    s.signIn({ name: n, phone: digits, email: s.knownUser(digits)?.email });
    s.notify(s.knownUser(digits) ? t(`Welcome back, ${n.split(" ")[0]}`, `फिर से स्वागत है, ${n.split(" ")[0]}`) : t(`Welcome, ${n.split(" ")[0]}`, `स्वागत है, ${n.split(" ")[0]}`));
    onDone();
  };
  const verify = () => { const known = s.knownUser(digits); if (known) finish(known.name); else setStep("name"); };

  if (step === "phone") return (
    <form className="si" onSubmit={(e) => { e.preventDefault(); if (phoneOk) { setStep("otp"); setSecs(30); } }}>
      <label className="si-field">
        <span className="si-lbl">{t("Mobile number", "मोबाइल नंबर")}</span>
        <span className="si-phone"><span className="si-cc">+91</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" maxLength={10} />
        </span>
      </label>
      {digits.length === 10 && !phoneOk && <p className="ad-err">{t("Enter a valid 10-digit Indian mobile number", "सही 10 अंकों का नंबर डालें")}</p>}
      <button type="submit" className="m-btn primary block" disabled={!phoneOk}>{t("Get one-time code", "कोड पाएँ")}</button>
      <p className="si-fine">{t("New here? The same step creates your account.", "नए हैं? यही कदम आपका खाता बना देगा।")}</p>
    </form>
  );

  if (step === "otp") return (
    <form className="si" onSubmit={(e) => { e.preventDefault(); if (otp.length === 6) verify(); }}>
      <p className="si-sent">{t("Code sent to", "कोड भेजा गया")} <b>+91 {digits.slice(0, 5)} {digits.slice(5)}</b> <button type="button" className="si-link" onClick={() => setStep("phone")}>{t("Change", "बदलें")}</button></p>
      <label className="si-boxes">
        <input ref={otpRef} className="si-otp" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" aria-label={t("One-time code", "कोड")} maxLength={6} />
        {Array.from({ length: 6 }, (_, k) => <span key={k} className={(k === otp.length ? "now" : "") + (otp[k] ? " full" : "")}>{otp[k] ?? ""}</span>)}
      </label>
      <button type="submit" className="m-btn primary block" disabled={otp.length !== 6}>{t("Verify and continue", "सत्यापित करें")}</button>
      <p className="si-fine">{secs > 0 ? t(`Resend code in 0:${String(secs).padStart(2, "0")}`, `0:${String(secs).padStart(2, "0")} में दोबारा`) : <button type="button" className="si-link" onClick={() => setSecs(30)}>{t("Resend code", "कोड दोबारा भेजें")}</button>}</p>
      <p className="si-proto"><Icon name="lock" size={16} /> {t("Prototype: no SMS is sent, any 6 digits will work.", "प्रोटोटाइप: कोई भी 6 अंक चलेंगे।")}</p>
    </form>
  );

  return (
    <form className="si" onSubmit={(e) => { e.preventDefault(); if (name.trim().length >= 2) finish(name.trim()); }}>
      <p className="si-sent">{t("Verified. One last thing: what should we call you?", "सत्यापित। आख़िरी कदम: आपका नाम?")}</p>
      <label className="ad-f"><span>{t("Your name", "आपका नाम")}</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" autoFocus placeholder={t("Full name", "पूरा नाम")} /></label>
      <button type="submit" className="m-btn primary block" disabled={name.trim().length < 2}>{t("Create account", "खाता बनाएँ")}</button>
    </form>
  );
}
