"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";

export function LoginForm() {
  const { signIn, user, ready, notify } = useStore();
  const router = useRouter();
  const next = useSearchParams().get("next") || "/my-thakurji";
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const codeRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (step === "code") codeRef.current?.focus(); }, [step]);

  const digits = phone.replace(/\D/g, "");
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Please enter your name.");
    if (digits.length !== 10) return setErr("Enter a 10-digit mobile number.");
    setErr(""); setStep("code");
  };
  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(code)) return setErr("Enter the 4-digit code.");
    signIn({ name: name.trim(), phone: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` });
    notify(`Radhe Radhe, ${name.trim().split(" ")[0]}. You are signed in.`);
    router.push(next.startsWith("/") && !next.startsWith("/login") ? next : "/my-thakurji");
  };

  return (
    <section className="lg">
      <div className="lg-art">
        <Image src="/img/p/yugal-makhmal-set.jpg" alt="" fill sizes="(max-width: 900px) 0px, 45vw" priority />
      </div>
      <div className="lg-card">
        <Mark size={64} />
        {ready && user ? (
          <>
            <h1>You are signed in</h1>
            <p className="lg-sub">As {user.name}, {user.phone}.</p>
            <Link href="/my-thakurji" className="btn btn-kumkum lg-btn">Go to My Thakurji <Icon name="arrowRight" size={18} /></Link>
          </>
        ) : step === "phone" ? (
          <form onSubmit={send} noValidate>
            <h1>Login or sign up</h1>
            <p className="lg-sub">Use your mobile number. We send a one-time code, so there is no password to remember.</p>
            <label className="lg-field"><span>Your name</span>
              <input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
            </label>
            <label className="lg-field"><span>Mobile number</span>
              <span className="lg-phone"><b>+91</b><input inputMode="numeric" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d ]/g, "").slice(0, 12))} placeholder="98765 43210" /></span>
            </label>
            {err && <p className="lg-err" role="alert">{err}</p>}
            <button className="btn btn-kumkum lg-btn" type="submit">Send code <Icon name="arrowRight" size={18} /></button>
            <p className="lg-fine">By continuing you agree to R2S2’s <Link href="/info/terms">terms</Link> and <Link href="/info/privacy">privacy policy</Link>.</p>
          </form>
        ) : (
          <form onSubmit={verify} noValidate>
            <h1>Enter the code</h1>
            <p className="lg-sub">Sent by SMS to +91 {digits.slice(0, 5)} {digits.slice(5)}. <button type="button" className="lg-link" onClick={() => { setStep("phone"); setCode(""); setErr(""); }}>Change number</button></p>
            <label className="lg-field"><span>4-digit code</span>
              <input ref={codeRef} className="lg-code" inputMode="numeric" autoComplete="one-time-code" maxLength={4} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="····" />
            </label>
            {err && <p className="lg-err" role="alert">{err}</p>}
            <button className="btn btn-kumkum lg-btn" type="submit">Verify and continue <Icon name="arrowRight" size={18} /></button>
            <p className="lg-fine">Prototype: no SMS is sent. Any 4 digits will sign you in.</p>
          </form>
        )}
      </div>
    </section>
  );
}
