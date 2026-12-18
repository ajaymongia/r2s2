"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { Mark } from "@/components/Logo";
import { useT } from "../_components/ui";
import { SignIn } from "../_components/SignIn";
import { AddressForm } from "../_components/Address";

/* Sign in or sign up. Shown after the tutorial on first run, and from Account / Orders later. */
export default function Login() {
  const s = useStore();
  const t = useT();
  const router = useRouter();
  const [next, setNext] = useState("/app");
  const [first, setFirst] = useState(false);
  const [askAddr, setAskAddr] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const n = q.get("next");
    if (n && n.startsWith("/app")) setNext(n);
    setFirst(q.has("first") || !s.onboarded);
  }, [s.onboarded]);

  const go = () => { if (!s.onboarded) s.setOnboarded(true); router.replace(next); };
  /* After signing in: no saved address yet → ask for one before moving on. */
  const [pending, setPending] = useState(false);
  const signedIn = () => setPending(true);
  useEffect(() => { // wait for the account's saved data to load before deciding
    if (!pending || !s.user) return;
    setPending(false);
    if (s.address) go(); else setAskAddr(true);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, s.user, s.address]);
  const checkout = next.startsWith("/app/checkout");

  return (
    <div className="lg">
      <div className="lg-hero">
        {!first && <button className="lg-x" onClick={() => router.back()} aria-label={t("Close", "बंद करें")}><Icon name="close" size={20} /></button>}
        <div className="lg-plates" aria-hidden>
          <span className="lg-plate a"><Image src="/img/p/gota-phool-poshak.jpg" alt="" fill sizes="120px" priority /></span>
          <span className="lg-plate b"><Image src="/img/p/yugal-makhmal-set.jpg" alt="" fill sizes="150px" priority /></span>
          <span className="lg-plate c"><Image src="/img/p/gulab-ittar.jpg" alt="" fill sizes="120px" priority /></span>
        </div>
        <Mark size={64} plate />
      </div>
      <div className="lg-card">
        {askAddr ? (
          <>
            <span className="lg-step"><Icon name="pin" size={22} /></span>
            <h1>{t("Where should we deliver?", "कहाँ डिलीवर करें?")}</h1>
            <p className="lg-sub">{checkout ? t("Add your address to continue to checkout. Type the PIN and we fill in the city.", "चेकआउट के लिए पता जोड़ें। पिन डालें, शहर अपने-आप भरेगा।") : t("Add it once and we’ll show delivery dates everywhere. Type the PIN and we fill in the city.", "एक बार पता जोड़ें, हर जगह डिलीवरी की तारीख दिखेगी।")}</p>
            <AddressForm onDone={() => { s.notify(t("Address saved", "पता सहेजा")); go(); }} onCancel={checkout ? undefined : go} cancelLabel={t("Add later", "बाद में")} />
          </>
        ) : (
          <>
            <h1>{checkout ? t("Sign in to check out", "चेकआउट के लिए साइन इन करें") : t("Sign in or create an account", "साइन इन करें या खाता बनाएँ")}</h1>
            <p className="lg-sub">{checkout ? t("So we can send order updates and keep your address for next time.", "ताकि ऑर्डर की जानकारी भेज सकें और पता सहेज सकें।") : t("Track orders, save your addresses and your Thakurji’s sizes, and check out faster.", "ऑर्डर ट्रैक करें, पते और नाप सहेजें, जल्दी चेकआउट करें।")}</p>
            <SignIn onDone={signedIn} />
            {checkout
              ? <button className="lg-guest" onClick={() => router.replace("/app/bag")}>{t("Back to bag", "बैग पर वापस")}</button>
              : <button className="lg-guest" onClick={go}>{first ? t("Explore as a guest", "मेहमान के रूप में देखें") : t("Not now", "अभी नहीं")}</button>}
            <p className="lg-terms">{t("By continuing you agree to our terms and privacy policy.", "जारी रखकर आप हमारी शर्तें और निजता नीति स्वीकार करते हैं।")}</p>
          </>
        )}
      </div>
    </div>
  );
}
