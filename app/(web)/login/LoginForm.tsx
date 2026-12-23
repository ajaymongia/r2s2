"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";
import { fmtPhone } from "@/lib/address";
import { AddressForm } from "../_components/AccountKit";

type Step = "phone" | "code" | "name" | "address";

/** Mobile number → one-time code → name (new numbers only) → delivery address (if none saved yet). */
export function LoginForm() {
  const s = useStore();
  const router = useRouter();
  const raw = useSearchParams().get("next") || "/account";
  const next = raw.startsWith("/") && !raw.startsWith("/login") && !raw.startsWith("//") ? raw : "/account";
  const checkout = next.startsWith("/checkout");

  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [secs, setSecs] = useState(30);
  const [pending, setPending] = useState(false);
  const codeRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const digits = phone.replace(/\D/g, "").slice(0, 10);

  useEffect(() => {
    if (step === "code") { codeRef.current?.focus(); setSecs(30); const id = setInterval(() => setSecs((x) => Math.max(0, x - 1)), 1000); return () => clearInterval(id); }
    if (step === "name") nameRef.current?.focus();
  }, [step]);

  const go = () => router.replace(next);

  /* Ask for an address only once the account's own data has loaded. */
  useEffect(() => {
    if (!pending || !s.user) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPending(false);
    if (s.address) go(); else setStep("address");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, s.user, s.address]);

  const finish = (n: string) => {
    const known = s.knownUser(digits);
    s.signIn({ name: n, phone: digits, email: known?.email });
    s.notify(known ? `Welcome back, ${n.split(" ")[0]}` : `Welcome, ${n.split(" ")[0]}. Your account is ready.`);
    setPending(true);
  };

  const sendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(digits)) return setErr("Enter a valid 10-digit mobile number.");
    setErr(""); setCode(""); setStep("code");
  };
  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code)) return setErr("Enter the 6-digit code.");
    setErr("");
    const known = s.knownUser(digits);
    if (known) finish(known.name); else setStep("name");
  };
  const saveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Please enter your name.");
    setErr(""); finish(name.trim());
  };

  const signedInAlready = s.ready && s.user && step === "phone" && !pending;

  return (
    <section className={"lg" + (step === "address" ? " lg-wide" : "")}>
      <div className="lg-art">
        <Image src="/img/p/yugal-makhmal-set.webp" alt="" fill sizes="(max-width: 900px) 0px, 45vw" priority />
        <div className="lg-art-cap">
          <b>{checkout ? "One step from checkout" : "Your R2S2 account"}</b>
          <ul>
            <li><Icon name="truck" size={16} /> Track every order from Vrindavan to your door</li>
            <li><Icon name="pin" size={16} /> Saved addresses for faster checkout</li>
            <li><Icon name="ruler" size={16} /> Your Thakurji’s sizes, on every device</li>
          </ul>
        </div>
      </div>

      <div className="lg-card">
        <Mark size={64} />
        {signedInAlready ? (
          <>
            <h1>You are signed in</h1>
            <p className="lg-sub">As {s.user!.name}, {fmtPhone(s.user!.phone)}.</p>
            <Link href={next} className="btn btn-kumkum lg-btn">Continue <Icon name="arrowRight" size={18} /></Link>
            <button type="button" className="lg-link lg-alt" onClick={s.signOut}>Not you? Sign out</button>
          </>
        ) : (
          <>
            {step === "phone" && (
              <form onSubmit={sendCode} noValidate>
                <h1>{checkout ? "Login to check out" : "Login or sign up"}</h1>
                <p className="lg-sub">{checkout ? "Sign in so we can save your address and send order updates on WhatsApp." : "Use your mobile number. We send a one-time code, so there is no password to remember."}</p>
                <label className="lg-field"><span>Mobile number</span>
                  <span className="lg-phone"><b>+91</b><input inputMode="numeric" autoComplete="tel-national" value={phone} maxLength={10} autoFocus onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); setErr(""); }} placeholder="98765 43210" /></span>
                </label>
                {err && <p className="lg-err" role="alert">{err}</p>}
                <button className="btn btn-kumkum lg-btn" type="submit">Send code <Icon name="arrowRight" size={18} /></button>
                <p className="lg-fine">By continuing you agree to R2S2’s <Link href="/info/terms">terms</Link> and <Link href="/info/privacy">privacy policy</Link>.</p>
                <div className="lg-or"><span>or</span></div>
                {checkout
                  ? <Link href="/" className="btn btn-line lg-btn" onClick={() => s.setBagOpen(true)}><Icon name="arrowLeft" size={18} /> Back to bag</Link>
                  : <Link href="/" className="btn btn-line lg-btn">Continue browsing as a guest</Link>}
              </form>
            )}

            {step === "code" && (
              <form onSubmit={verify} noValidate>
                <h1>Enter the code</h1>
                <p className="lg-sub">Sent by SMS to {fmtPhone(digits)}. <button type="button" className="lg-link" onClick={() => { setStep("phone"); setErr(""); }}>Change number</button></p>
                <label className="lg-field"><span>6-digit code</span>
                  <input ref={codeRef} className="lg-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, "").slice(0, 6)); setErr(""); }} placeholder="······" />
                </label>
                {err && <p className="lg-err" role="alert">{err}</p>}
                <button className="btn btn-kumkum lg-btn" type="submit">Verify and continue <Icon name="arrowRight" size={18} /></button>
                <p className="lg-fine">{secs > 0 ? <>Resend code in 0:{String(secs).padStart(2, "0")}</> : <button type="button" className="lg-link" onClick={() => { setSecs(30); s.notify("A new code is on its way"); }}>Resend code</button>}</p>
                <p className="lg-fine">Prototype: no SMS is sent. Any 6 digits will work.</p>
              </form>
            )}

            {step === "name" && (
              <form onSubmit={saveName} noValidate>
                <h1>Welcome to R2S2</h1>
                <p className="lg-sub">This number is new to us. What should we call you?</p>
                <label className="lg-field"><span>Your name</span>
                  <input ref={nameRef} autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); setErr(""); }} placeholder="Full name" />
                </label>
                {err && <p className="lg-err" role="alert">{err}</p>}
                <button className="btn btn-kumkum lg-btn" type="submit">Create account <Icon name="arrowRight" size={18} /></button>
              </form>
            )}

            {step === "address" && (
              <div>
                <h1>Where should we deliver?</h1>
                <p className="lg-sub">{checkout ? "Add a delivery address to continue to checkout." : "Save an address now and checkout takes one click. You can also add it later."}</p>
                <AddressForm onDone={go} onCancel={checkout ? undefined : go} cancelLabel="Add later" submitLabel={checkout ? "Save and continue" : "Save address"} />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
