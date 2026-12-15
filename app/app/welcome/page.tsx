"use client";
import { shower } from "@/components/motion/petals";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";
import { ThakurjiForm, useT, device } from "../_components/ui";

export default function Welcome() {
  const s = useStore();
  const t = useT();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const done = () => { s.setOnboarded(true); router.replace("/app"); };

  return (
    <div className="m-welcome">
      <div className={"m-welcome-bg" + (step > 0 ? " dim" : "")}>
        <Image src="/img/kr-night-1.jpg" alt="" fill sizes="430px" priority />
      </div>
      <div className="m-welcome-dots" aria-hidden>{[0, 1, 2].map((k) => <i key={k} className={k === step ? "on" : ""} />)}</div>
      {step < 2 && <button className="m-welcome-skip" onClick={done}>{t("Skip", "छोड़ें")}</button>}

      {step === 0 && (
        <div className="m-welcome-in">
          <Mark size={72} color="var(--gold-soft)" bg="#0B1A2C" />
          <p className="deva m-welcome-tag">राधा रानी · श्याम सुन्दर</p>
          <h1>{t("Dress your Thakurji the way you would dress family.", "अपने ठाकुर जी को परिवार की तरह सजाएँ।")}</h1>
          <p>{t("Poshak, mukut and shringar made by hand in Vrindavan, Jaipur and Bareilly. Sized in inches, so it fits the first time.", "वृंदावन, जयपुर और बरेली में हाथ से बनी पोशाक, मुकुट और श्रृंगार।")}</p>
          <div className="m-welcome-lang">
            <button className={s.lang === "en" ? "on" : ""} onClick={() => s.setLang("en")}>English</button>
            <button className={"deva" + (s.lang === "hi" ? " on" : "")} onClick={() => s.setLang("hi")}>हिन्दी</button>
          </div>
          <button className="m-btn light block" onClick={() => setStep(1)}>{t("Begin", "शुरू करें")} <Icon name="arrowRight" size={18} /></button>
        </div>
      )}

      {step === 1 && (
        <div className="m-welcome-in top">
          <h1 className="sm">{t("Who do you serve at home?", "आपके घर में कौन विराजमान हैं?")}</h1>
          <p>{t("Measure from the base to the top of the head, leaving the crown out. We use this to show only what fits.", "आधार से सिर तक नापें, मुकुट छोड़कर।")}</p>
          <ThakurjiForm dark onDone={(tj) => { s.setActive(tj.id); setStep(2); setTimeout(() => shower({ host: device(), count: 90 }), 200); }} />
        </div>
      )}

      {step === 2 && (
        <div className="m-welcome-in">
          <span className="m-welcome-ok"><Icon name="check" size={34} stroke={2.4} /></span>
          <h1>{s.active ? t(`${s.active.name} is all set.`, `${s.active.name} तैयार हैं।`) : t("All set.", "तैयार।")}</h1>
          <p>{t("Turn on festival reminders and we’ll message you on WhatsApp a week before each order-by date.", "उत्सव से एक हफ़्ता पहले व्हाट्सएप पर याद दिलाएँगे।")}</p>
          <label className="m-welcome-toggle">
            <span><b>{t("Festival reminders", "उत्सव याद")}</b>{t("About twice a month. No offers.", "महीने में लगभग दो बार।")}</span>
            <input type="checkbox" className="m-toggle" checked={s.reminders.festivals} onChange={(e) => s.setReminder("festivals", e.target.checked)} />
          </label>
          <button className="m-btn light block" onClick={done}>{t("Open the app", "ऐप खोलें")} <Icon name="arrowRight" size={18} /></button>
        </div>
      )}
    </div>
  );
}
