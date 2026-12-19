"use client";
import { useEffect, useState } from "react";
import { lookupPin, type PinInfo } from "@/lib/pincode";

/** Looks up a 6-digit PIN as soon as it is complete. status: idle | loading | found | missing */
export function usePin(pin: string, enabled = true) {
  const [st, setSt] = useState<{ status: "idle" | "loading" | "found" | "missing"; info: PinInfo | null; pin: string }>({ status: "idle", info: null, pin: "" });
  useEffect(() => {
    if (!enabled || !/^\d{6}$/.test(pin)) { setSt({ status: "idle", info: null, pin }); return; }
    const ctl = new AbortController();
    setSt({ status: "loading", info: null, pin });
    lookupPin(pin, ctl.signal).then((info) => { if (!ctl.signal.aborted) setSt({ status: info ? "found" : "missing", info, pin }); });
    return () => ctl.abort();
  }, [pin, enabled]);
  return st;
}
