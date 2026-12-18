"use client";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/Logo";

const KEY = "r2s2.appsplash";
const HOLD = 2600;

/** App launch screen: flat teal, the emblem on an ivory disc, a gold ring that draws itself.
 *  Plays once per browser session; a tap skips it. */
export function Splash({ onDone }: { onDone?: () => void }) {
  const [phase, setPhase] = useState<"off" | "in" | "out">("off");
  const done = useRef(onDone);
  done.current = onDone;
  const started = useRef(false);

  useEffect(() => {
    if (!started.current) {
      if (sessionStorage.getItem(KEY)) { done.current?.(); return; }
      started.current = true;
      sessionStorage.setItem(KEY, "1");
      setPhase("in");
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = setTimeout(() => setPhase("out"), reduce ? 900 : HOLD);
    return () => clearTimeout(a);
  }, []);

  useEffect(() => {
    if (phase !== "out") return;
    const b = setTimeout(() => { setPhase("off"); done.current?.(); }, 560);
    return () => clearTimeout(b);
  }, [phase]);

  if (phase === "off") return null;
  return (
    <div className={"sp" + (phase === "out" ? " out" : "")} role="presentation" onClick={() => setPhase("out")}>
      <div className="sp-mid">
        <span className="sp-emblem">
          <svg className="sp-ring" viewBox="0 0 220 220" aria-hidden>
            <circle cx="110" cy="110" r="106" />
          </svg>
          <span className="sp-disc"><Mark size={140} /></span>
        </span>
        <p className="sp-title">Poshak for your Thakurji</p>
        <p className="sp-hindi deva">राधा राधा श्याम श्याम</p>
      </div>
      <div className="sp-foot">
        <span className="sp-bar"><i /></span>
        <span>Poshak from Vrindavan and Jaipur, ittar from Kannauj</span>
      </div>
    </div>
  );
}
