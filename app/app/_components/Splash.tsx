"use client";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/Logo";

const KEY = "r2s2.appsplash";
const HOLD = 2600;

/** App launch screen: maroon with the kairi pattern and the stacked logo in gold (brand book page 58).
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
        <Mark size={168} className="sp-logo" />
        <p className="sp-title">Clothing for your Thakurji, made to measure</p>
      </div>
      <div className="sp-foot">
        <span className="sp-bar"><i /></span>
        <span>Poshak from Vrindavan and Jaipur, ittar from Kannauj</span>
      </div>
    </div>
  );
}
