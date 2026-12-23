"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { LogoH } from "@/components/Logo";
import { useT } from "../_components/ui";

/* First run: three tutorial slides, then sign in or sign up, then home. */
const SLIDES = [
  {
    img: "/img/cr-karigar-hindu.jpg", photo: true, icon: "hand", bg: "#7A1C2E",
    en: ["Made by hand in Vrindavan", "Every poshak is stitched by karigar families in Vrindavan and Jaipur, with real gota, zari and makhmal."],
    hi: ["वृंदावन में हाथ से बनी", "हर पोशाक वृंदावन और जयपुर के कारीगर परिवार सिलते हैं।"],
  },
  {
    img: "/img/lg/makhmal-thakur-ji-front.webp", icon: "ruler", bg: "#7A1C2E",
    en: ["Sized in inches, fits the first time", "Save your Thakurji’s height once. We show only the poshak that fits, and exchange free within 10 days if it doesn’t."],
    hi: ["इंच में नाप, पहली बार में सही", "ठाकुर जी की ऊँचाई एक बार सहेजें, हम सिर्फ़ सही पोशाक दिखाएँगे।"],
  },
  {
    img: "/img/p/gulab-ittar.webp", icon: "truck", bg: "#7A1C2E",
    en: ["Temple ittar, and every order tracked", "Alcohol-free ittar from Kannauj. Follow each order from hand-finishing to your mandir."],
    hi: ["मंदिर का इत्र, हर ऑर्डर ट्रैक", "कन्नौज का बिना अल्कोहल इत्र। हर ऑर्डर अपने मंदिर तक ट्रैक करें।"],
  },
];

export default function Welcome() {
  const s = useStore();
  const t = useT();
  const router = useRouter();
  const [i, setI] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const last = i === SLIDES.length - 1;
  const toLogin = () => router.push("/app/login?first=1");
  const next = () => (last ? toLogin() : setI(i + 1));

  return (
    <div className="wl" style={{ ["--wl-bg" as string]: SLIDES[i].bg }}
      onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY }; }}
      onPointerUp={(e) => {
        const st = start.current; start.current = null; if (!st) return;
        const dx = e.clientX - st.x;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - st.y)) { if (dx < 0) next(); else if (i > 0) setI(i - 1); }
      }}>
      <header className="wl-top">
        <LogoH width={120} />
        <span className="wl-lang" role="radiogroup" aria-label="Language">
          <button role="radio" aria-checked={s.lang === "en"} className={s.lang === "en" ? "on" : ""} onClick={() => s.setLang("en")}>EN</button>
          <button role="radio" aria-checked={s.lang === "hi"} className={"deva" + (s.lang === "hi" ? " on" : "")} onClick={() => s.setLang("hi")}>हिं</button>
        </span>
        <button className="wl-skip" onClick={toLogin}>{t("Skip", "छोड़ें")}</button>
      </header>

      <div className="wl-stage">
        {SLIDES.map((sl, k) => (
          <figure key={sl.img} className={"wl-art" + (k === i ? " on" : k < i ? " past" : "") + (sl.photo ? " photo" : "")} aria-hidden={k !== i}>
            <span className="wl-arch"><Image src={sl.img} alt="" fill sizes="320px" priority={k === 0} /></span>
            <span className="wl-badge"><Icon name={sl.icon} size={26} /></span>
          </figure>
        ))}
      </div>

      <div className="wl-card">
        <div className="wl-dots" aria-hidden>{SLIDES.map((_, k) => <i key={k} className={k === i ? "on" : ""} />)}</div>
        <div className="wl-copy" key={i}>
          <h1>{t(SLIDES[i].en[0], SLIDES[i].hi[0])}</h1>
          <p>{t(SLIDES[i].en[1], SLIDES[i].hi[1])}</p>
        </div>
        <div className="wl-acts">
          {i > 0 && <button className="wl-back" onClick={() => setI(i - 1)} aria-label={t("Back", "पीछे")}><Icon name="arrowLeft" size={20} /></button>}
          <button className="m-btn primary grow" onClick={next}>{last ? t("Get started", "शुरू करें") : t("Next", "आगे")} <Icon name="arrowRight" size={18} /></button>
        </div>
      </div>
    </div>
  );
}
