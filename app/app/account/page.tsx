"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { Mark } from "@/components/Logo";
import { PAGES } from "@/lib/help";
import { NavBar, Sheet, useT } from "../_components/ui";
import { AddressPicker, addrShort } from "../_components/Address";

type Panel = null | "profile" | "addresses" | "payments" | "faq" | "shipping" | "returns" | "contact";

export default function Account() {
  const s = useStore();
  const t = useT();
  const router = useRouter();
  const [panel, setPanel] = useState<Panel>(null);
  const close = () => setPanel(null);
  const signIn = () => router.push("/app/login?next=/app/account");

  useEffect(() => { if (new URLSearchParams(location.search).get("signin")) router.replace("/app/login?next=/app/account"); }, [router]);

  const initials = (s.user?.name ?? "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "R";
  const help: { k: Panel; icon: string; en: string; hi: string }[] = [
    { k: "faq", icon: "chat", en: "Questions, answered", hi: "सवाल-जवाब" },
    { k: "shipping", icon: "truck", en: "Shipping and delivery", hi: "शिपिंग और डिलीवरी" },
    { k: "returns", icon: "refresh", en: "Exchanges: the Fit Promise", hi: "बदलाव: फ़िट प्रॉमिस" },
    { k: "contact", icon: "hand", en: "Talk to a sevak", hi: "सेवक से बात करें" },
  ];

  return (
    <div className="m-page ac">
      <NavBar title={t("Account", "खाता")} />
      <header className="m-plain-head"><h1>{t("Account", "खाता")}</h1></header>

      {/* ---------- profile card ---------- */}
      {s.user ? (
        <button className="ac-me" onClick={() => setPanel("profile")}>
          <span className="ac-av">{initials}</span>
          <span className="ac-me-txt"><b>{s.user.name}</b><em>+91 {s.user.phone}{s.user.email ? ` · ${s.user.email}` : ""}</em></span>
          <span className="ac-edit">{t("Edit", "बदलें")}</span>
        </button>
      ) : (
        <div className="ac-guest">
          <span className="ac-guest-mark"><Mark size={52} /></span>
          <div>
            <b>{t("Sign in to R2S2", "R2S2 में साइन इन करें")}</b>
            <p>{t("Track orders, save addresses and check out faster.", "ऑर्डर ट्रैक करें, पते सहेजें और जल्दी चेकआउट करें।")}</p>
          </div>
          <button className="m-btn primary block" onClick={signIn}>{t("Sign in or create account", "साइन इन या खाता बनाएँ")}</button>
        </div>
      )}

      {/* ---------- quick tiles (signed in only) ---------- */}
      {s.user && (
      <nav className="ac-tiles" aria-label={t("Shortcuts", "शॉर्टकट")}>
        <Link href="/app/orders" className="ac-tile"><span className="ac-tile-ico"><Icon name="box" size={22} /></span><b>{t("Orders", "ऑर्डर")}</b><em>{s.orders.length || t("None yet", "अभी नहीं")}</em></Link>
        <Link href="/app/thakurji#saved" className="ac-tile"><span className="ac-tile-ico"><Icon name="heart" size={22} /></span><b>{t("Saved", "सहेजे")}</b><em>{s.wishlist.length}</em></Link>
        <button className="ac-tile" onClick={() => setPanel("addresses")}><span className="ac-tile-ico"><Icon name="pin" size={22} /></span><b>{t("Addresses", "पते")}</b><em>{s.addresses.length}</em></button>
        <button className="ac-tile" onClick={() => setPanel("payments")}><span className="ac-tile-ico"><Icon name="upi" size={22} /></span><b>{t("Payments", "भुगतान")}</b><em>{s.upi.length ? `${s.upi.length} UPI` : t("Add", "जोड़ें")}</em></button>
      </nav>
      )}

      {/* ---------- my thakurji ---------- */}
      <p className="ac-label">{t("For your mandir", "आपके मंदिर के लिए")}</p>
      <div className="m-group">
        <Link href="/app/thakurji" className="m-row"><span className="m-row-ico ac-ico"><Icon name="lotus" size={20} /></span><span><b>{t("My Thakurji", "मेरे ठाकुर जी")}</b><em>{s.thakurjis.length ? s.thakurjis.map((x) => `${x.name} ${x.heightIn}″`).join(", ") : t("Save sizes so we show only what fits", "नाप सहेजें")}</em></span><Icon name="chevronRight" size={18} /></Link>
        <Link href="/app/darshan" className="m-row"><span className="m-row-ico ac-ico"><Icon name="play" size={20} /></span><span><b>{t("Darshan", "दर्शन")}</b><em>{t("Homes dressing their Thakurji, shoppable", "दूसरे घरों के ठाकुर जी")}</em></span><Icon name="chevronRight" size={18} /></Link>
        {s.user && <Link href="/app/thakurji#reminders" className="m-row"><span className="m-row-ico ac-ico"><Icon name="bell" size={20} /></span><span><b>{t("Festival reminders", "उत्सव रिमाइंडर")}</b><em>{s.reminders.festivals ? t("On, a week before each order-by date", "चालू") : t("Off", "बंद")}</em></span><Icon name="chevronRight" size={18} /></Link>}
      </div>

      {s.user && (
        <>
      {/* ---------- account ---------- */}
      <p className="ac-label">{t("Your account", "आपका खाता")}</p>
      <div className="m-group">
        <Link href="/app/orders" className="m-row"><span className="m-row-ico ac-ico"><Icon name="box" size={20} /></span><span><b>{t("My orders", "मेरे ऑर्डर")}</b><em>{t("Track, view details, order again", "ट्रैक करें, दोबारा मँगाएँ")}</em></span><Icon name="chevronRight" size={18} /></Link>
        <button className="m-row" onClick={() => setPanel("addresses")}><span className="m-row-ico ac-ico"><Icon name="pin" size={20} /></span><span><b>{t("Saved addresses", "सहेजे पते")}</b><em>{s.address ? `${s.address.kind} · ${addrShort(s.address)}` : t("Add where we should deliver", "डिलीवरी का पता जोड़ें")}</em></span><Icon name="chevronRight" size={18} /></button>
        <button className="m-row" onClick={() => setPanel("payments")}><span className="m-row-ico ac-ico"><Icon name="card" size={20} /></span><span><b>{t("Payment methods", "भुगतान के तरीके")}</b><em>{s.upi.length ? s.upi.join(", ") : t("UPI IDs for one-tap checkout", "UPI आईडी जोड़ें")}</em></span><Icon name="chevronRight" size={18} /></button>
      </div>

        </>
      )}

      {/* ---------- preferences ---------- */}
      <p className="ac-label">{t("Preferences", "पसंद")}</p>
      <div className="m-group">
        <div className="m-row static">
          <span className="m-row-ico ac-ico"><Icon name="globe" size={20} /></span>
          <span><b>{t("Language", "भाषा")}</b></span>
          <span className="ac-seg" role="radiogroup" aria-label={t("Language", "भाषा")}>
            <button role="radio" aria-checked={s.lang === "en"} className={s.lang === "en" ? "on" : ""} onClick={() => s.setLang("en")}>English</button>
            <button role="radio" aria-checked={s.lang === "hi"} className={"deva" + (s.lang === "hi" ? " on" : "")} onClick={() => s.setLang("hi")}>हिंदी</button>
          </span>
        </div>
      </div>

      {/* ---------- help ---------- */}
      <p className="ac-label">{t("Help", "मदद")}</p>
      <div className="m-group">
        {help.map((h) => (
          <button key={h.en} className="m-row" onClick={() => setPanel(h.k)}><span className="m-row-ico ac-ico"><Icon name={h.icon} size={20} /></span><span><b>{t(h.en, h.hi)}</b></span><Icon name="chevronRight" size={18} /></button>
        ))}
      </div>

      <div className="m-group ac-more">
        <Link href="/" className="m-row"><span className="m-row-ico ac-ico"><Icon name="home" size={20} /></span><span><b>{t("Open the website", "वेबसाइट खोलें")}</b><em>{t("Your bag and Thakurji come along", "आपका बैग साथ रहेगा")}</em></span><Icon name="chevronRight" size={18} /></Link>
        <button className="m-row" onClick={() => s.setOnboarded(false)}><span className="m-row-ico ac-ico"><Icon name="refresh" size={20} /></span><span><b>{t("Replay the welcome", "स्वागत फिर देखें")}</b></span><Icon name="chevronRight" size={18} /></button>
      </div>

      {s.user && <button className="ac-out" onClick={() => { s.signOut(); s.notify(t("Signed out", "साइन आउट")); }}>{t("Sign out", "साइन आउट")}</button>}
      <footer className="ac-foot"><Mark size={40} /><span>R2S2 · {t("Poshak and ittar, made by hand", "हाथ से बनी पोशाक और इत्र")}</span><em>{t("Prototype build", "प्रोटोटाइप")}</em></footer>

      {/* ---------- sheets ---------- */}
      <Sheet open={panel === "profile"} onClose={close} title={t("Your details", "आपकी जानकारी")}>
        {panel === "profile" && <Profile onDone={close} />}
      </Sheet>
      <Sheet open={panel === "addresses"} onClose={close} title={t("Saved addresses", "सहेजे पते")} tall>
        {panel === "addresses" && <AddressPicker manage />}
      </Sheet>
      <Sheet open={panel === "payments"} onClose={close} title={t("Payment methods", "भुगतान के तरीके")}>
        {panel === "payments" && <Payments />}
      </Sheet>
      {(["faq", "shipping", "returns", "contact"] as const).map((k) => (
        <Sheet key={k} open={panel === k} onClose={close} title={PAGES[k].title} tall={k === "faq"}>
          {panel === k && <HelpBody slug={k} />}
        </Sheet>
      ))}
    </div>
  );
}

function Profile({ onDone }: { onDone: () => void }) {
  const s = useStore();
  const t = useT();
  const [name, setName] = useState(s.user?.name ?? "");
  const [email, setEmail] = useState(s.user?.email ?? "");
  const emailOk = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <div className="si">
      <label className="ad-f"><span>{t("Name", "नाम")}</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
      <label className="ad-f"><span>{t("Mobile", "मोबाइल")}</span><input value={`+91 ${s.user?.phone ?? ""}`} readOnly /></label>
      <label className={"ad-f" + (emailOk ? "" : " bad")}><span>{t("Email (for invoices)", "ईमेल (बिल के लिए)")}</span><input value={email} onChange={(e) => setEmail(e.target.value.trim())} inputMode="email" autoComplete="email" /></label>
      <button className="m-btn primary block" disabled={name.trim().length < 2 || !emailOk} onClick={() => { s.signIn({ name: name.trim(), phone: s.user!.phone, email: email || undefined }); s.notify(t("Details saved", "सहेजा गया")); onDone(); }}>{t("Save", "सहेजें")}</button>
    </div>
  );
}

function Payments() {
  const s = useStore();
  const t = useT();
  const [upi, setUpi] = useState("");
  const ok = /^[\w.-]{2,}@[a-z][a-z0-9]{1,}$/i.test(upi.trim());
  return (
    <div className="pm">
      <p className="ac-label sm">{t("Saved UPI IDs", "सहेजी UPI आईडी")}</p>
      {s.upi.length ? (
        <div className="m-list">
          {s.upi.map((u) => (
            <div key={u} className="m-list-row static">
              <span className="m-row-ico ac-ico"><Icon name="upi" size={18} /></span>
              <span><b>{u}</b><em>{t("Used first at checkout", "चेकआउट में पहले")}</em></span>
              <button className="si-link" onClick={() => s.removeUpi(u)}>{t("Remove", "हटाएँ")}</button>
            </div>
          ))}
        </div>
      ) : <p className="pm-empty">{t("No UPI ID saved yet.", "अभी कोई UPI आईडी नहीं।")}</p>}
      <div className="pm-add">
        <input value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="name@bank" autoCapitalize="off" autoCorrect="off" aria-label={t("UPI ID", "UPI आईडी")} />
        <button className="m-btn primary" disabled={!ok} onClick={() => { s.addUpi(upi.trim().toLowerCase()); setUpi(""); s.notify(t("UPI ID saved", "UPI आईडी सहेजी")); }}>{t("Save", "सहेजें")}</button>
      </div>
      <div className="pm-note">
        <p><Icon name="card" size={16} /> {t("Cards and netbanking are entered at checkout. This prototype never stores card numbers.", "कार्ड और नेटबैंकिंग चेकआउट में।")}</p>
        <p><Icon name="cash" size={16} /> {t("Pay on delivery is available in India for pieces in stock.", "भारत में स्टॉक वाले सामान पर कैश ऑन डिलीवरी।")}</p>
      </div>
    </div>
  );
}

function HelpBody({ slug }: { slug: string }) {
  const pg = PAGES[slug];
  return (
    <div className="hp">
      <p className="hp-lede">{pg.lede}</p>
      {pg.blocks.map((b, k) => (
        <div key={k} className="hp-block">
          {b.h && <h3>{b.h}</h3>}
          {b.p?.map((x) => <p key={x}>{x}</p>)}
          {b.list && <ul>{b.list.map((x) => <li key={x}>{x}</li>)}</ul>}
          {b.qa?.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      ))}
    </div>
  );
}
