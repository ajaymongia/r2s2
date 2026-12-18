"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/DuoIcon";
import { Mark } from "@/components/Logo";
import { haptic, useDragSheet } from "../_components/motion";

/* A payment-gateway style sheet for the prototype: method list, UPI, card, netbanking,
   then a processing screen and a success tick. No real payment is taken and nothing typed here leaves the page.
   In production the gateway's own checkout replaces this component. */

export type GatewayMethod = "upi" | "card" | "netbanking";
type Screen = "home" | "upi" | "card" | "netbanking" | "processing" | "success";

const UPI_APPS = [
  { id: "gpay", label: "Google Pay", short: "G", tone: "#1A73E8" },
  { id: "phonepe", label: "PhonePe", short: "Pe", tone: "#5F259F" },
  { id: "paytm", label: "Paytm", short: "P", tone: "#00B9F1" },
  { id: "bhim", label: "BHIM", short: "B", tone: "#E8710A" },
];
const BANKS = [
  { id: "sbi", label: "SBI", tone: "#2D5FA8" },
  { id: "hdfc", label: "HDFC", tone: "#11367A" },
  { id: "icici", label: "ICICI", tone: "#B02A30" },
  { id: "axis", label: "Axis", tone: "#97144D" },
  { id: "kotak", label: "Kotak", tone: "#C8102E" },
  { id: "bob", label: "BoB", tone: "#E35205" },
];

export function PayGateway({ amount, phone, india, onClose, onPaid }: {
  amount: string; phone: string; india: boolean; onClose: () => void; onPaid: (m: GatewayMethod) => void;
}) {
  const [screen, setScreen] = useState<Screen>("home");
  const [method, setMethod] = useState<GatewayMethod>("upi");
  const [app, setApp] = useState<string | null>(null);
  const [vpa, setVpa] = useState("");
  const [bank, setBank] = useState<string | null>(null);
  const [card, setCard] = useState({ num: "", exp: "", cvv: "", name: "" });
  const [open, setOpen] = useState(false);
  const [secs, setSecs] = useState(300);
  const paid = useRef(onPaid);
  paid.current = onPaid;
  const fired = useRef(false);
  const [payId] = useState(() => "pay_" + Math.random().toString(36).slice(2, 12).toUpperCase());

  useEffect(() => { const id = requestAnimationFrame(() => setOpen(true)); return () => cancelAnimationFrame(id); }, []);

  useEffect(() => {
    if (screen !== "processing") return;
    const tick = setInterval(() => setSecs((x) => Math.max(0, x - 1)), 1000);
    const done = setTimeout(() => setScreen("success"), method === "upi" ? 3200 : 2600);
    return () => { clearInterval(tick); clearTimeout(done); };
  }, [screen, method]);

  useEffect(() => {
    if (screen !== "success") return;
    haptic(14);
    const id = setTimeout(() => { if (!fired.current) { fired.current = true; paid.current(method); } }, 1700);
    return () => clearTimeout(id);
  }, [screen, method]);

  const pay = (m: GatewayMethod) => { setMethod(m); setSecs(300); setScreen("processing"); };
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLButtonElement>(null);
  const { dismiss, handlers } = useDragSheet({ panel, scrim, onDismiss: onClose, enabled: screen !== "processing" && screen !== "success" });
  const close = () => { if (screen === "processing" || screen === "success") return; dismiss(); };
  const back = () => setScreen("home");

  const cardDigits = card.num.replace(/\D/g, "");
  const cardOk = cardDigits.length >= 15 && /^\d{2}\s?\/\s?\d{2}$/.test(card.exp) && /^\d{3,4}$/.test(card.cvv);
  const vpaOk = /^[\w.-]{2,}@[a-z]{2,}$/i.test(vpa);
  const busy = screen === "processing" || screen === "success";

  return (
    <div className={"pg" + (open ? " open" : "")} role="dialog" aria-modal="true" aria-label="Payment">
      <button ref={scrim} className="pg-scrim" aria-label="Close payment" onClick={close} />
      <div ref={panel} className="pg-sheet">
        {/* merchant header: drag it down to close */}
        <header className="pg-head" {...handlers}>
          {!busy && <span className="pg-grab" aria-hidden />}
          <div className="pg-head-row">
            {screen !== "home" && !busy
              ? <button className="pg-x" onClick={back} aria-label="Back"><Icon name="arrowLeft" size={20} /></button>
              : <span className="pg-logo"><Mark size={30} /></span>}
            <span className="pg-merchant"><b>R2S2</b><em>Poshak for your Thakurji</em></span>
            {!busy && <button className="pg-x" onClick={close} aria-label="Close"><Icon name="close" size={20} /></button>}
          </div>
          <div className="pg-amt"><span>Amount to pay</span><b>{amount}</b></div>
        </header>

        <div className="pg-body">
          {screen === "home" && (
            <>
              <div className="pg-contact"><Icon name="user" size={16} /><span>{phone}</span><em>Contact</em></div>
              {india && (
                <>
                  <p className="pg-label">Pay with UPI</p>
                  <div className="pg-apps">
                    {UPI_APPS.map((u) => (
                      <button key={u.id} onClick={() => { setApp(u.id); pay("upi"); }}>
                        <span className="pg-app" style={{ background: u.tone }}>{u.short}</span>{u.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
              <p className="pg-label">All payment options</p>
              <ul className="pg-list">
                {india && <li><button onClick={() => { setMethod("upi"); setScreen("upi"); }}><span className="pg-ico"><Icon name="upi" size={20} /></span><span><b>UPI</b><em>QR code or UPI ID</em></span><Icon name="chevronRight" size={18} /></button></li>}
                <li><button onClick={() => { setMethod("card"); setScreen("card"); }}><span className="pg-ico"><Icon name="card" size={20} /></span><span><b>Card</b><em>Visa, Mastercard, RuPay</em></span><Icon name="chevronRight" size={18} /></button></li>
                {india && <li><button onClick={() => { setMethod("netbanking"); setScreen("netbanking"); }}><span className="pg-ico"><Icon name="bank" size={20} /></span><span><b>Netbanking</b><em>All major Indian banks</em></span><Icon name="chevronRight" size={18} /></button></li>}
              </ul>
            </>
          )}

          {screen === "upi" && (
            <>
              <p className="pg-label">Scan and pay</p>
              <div className="pg-qr">
                <QR />
                <div><b>Scan with any UPI app</b><span>Open the app, scan the code and approve {amount}.</span><div className="pg-qr-apps">{UPI_APPS.map((u) => <span key={u.id} style={{ background: u.tone }}>{u.short}</span>)}</div></div>
              </div>
              <p className="pg-or"><span>or</span></p>
              <p className="pg-label">Pay with UPI ID</p>
              <label className="pg-f"><input value={vpa} onChange={(e) => setVpa(e.target.value.trim())} placeholder="name@bank" autoCapitalize="off" autoCorrect="off" /></label>
              <p className="pg-hint">A payment request will be sent to this UPI ID.</p>
            </>
          )}

          {screen === "card" && (
            <>
              <p className="pg-label">Add card details</p>
              <div className="pg-card">
                <label className="pg-f"><span>Card number</span><input value={card.num} onChange={(e) => setCard({ ...card, num: e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ") })} inputMode="numeric" placeholder="4111 1111 1111 1111" autoComplete="off" /></label>
                <div className="pg-2">
                  <label className="pg-f"><span>Expiry</span><input value={card.exp} onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); setCard({ ...card, exp: d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d }); }} inputMode="numeric" placeholder="MM / YY" autoComplete="off" /></label>
                  <label className="pg-f"><span>CVV</span><input value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} inputMode="numeric" placeholder="123" type="password" autoComplete="off" /></label>
                </div>
                <label className="pg-f"><span>Name on card</span><input value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} autoComplete="off" /></label>
              </div>
              <p className="pg-hint warn"><Icon name="shield" size={14} />Prototype: use the test number above. Do not enter a real card.</p>
            </>
          )}

          {screen === "netbanking" && (
            <>
              <p className="pg-label">Popular banks</p>
              <div className="pg-banks" role="radiogroup">
                {BANKS.map((b) => (
                  <button key={b.id} role="radio" aria-checked={bank === b.id} className={bank === b.id ? "on" : ""} onClick={() => setBank(b.id)}>
                    <span style={{ background: b.tone }}>{b.label.slice(0, 2)}</span>{b.label}
                  </button>
                ))}
              </div>
              <p className="pg-hint">You will be taken to your bank’s page to sign in and approve.</p>
            </>
          )}

          {screen === "processing" && (
            <div className="pg-proc" aria-live="polite">
              <span className="pg-spin"><i /></span>
              <b>{method === "upi" && app ? `Approve in ${UPI_APPS.find((u) => u.id === app)?.label}` : method === "upi" ? "Waiting for UPI approval" : method === "netbanking" ? "Connecting to your bank" : "Processing your payment"}</b>
              <p>{method === "upi" ? `Open the app and approve ${amount} to R2S2.` : "This takes a few seconds."}</p>
              {method === "upi" && <span className="pg-timer">Request expires in {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}</span>}
              <p className="pg-warn"><Icon name="shield" size={14} />Please don’t press back or close the app</p>
            </div>
          )}

          {screen === "success" && (
            <div className="pg-ok" aria-live="polite">
              <span className="pg-tick"><svg viewBox="0 0 52 52" aria-hidden><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-15" /></svg></span>
              <b>Payment successful</b>
              <p>{amount} paid to R2S2</p>
              <span className="pg-id">{payId}</span>
              <p className="pg-redirect">Taking you back to R2S2…</p>
            </div>
          )}
        </div>

        {(screen === "upi" || screen === "card" || screen === "netbanking") && (
          <div className="pg-foot">
            <button className="pg-pay" disabled={screen === "upi" ? !vpaOk : screen === "card" ? !cardOk : !bank} onClick={() => pay(method)}>Pay {amount}</button>
          </div>
        )}
        <p className="pg-secure"><Icon name="lock" size={12} />Secure payment · prototype, no money is taken</p>
      </div>
    </div>
  );
}

/** A decorative QR-style pattern for the prototype. It encodes nothing. */
function QR() {
  const n = 21;
  const cells: [number, number][] = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!finder(x, y) && rnd() > 0.52) cells.push([x, y]);
  const eye = (x: number, y: number) => (
    <g key={`${x}-${y}`}><rect x={x} y={y} width="7" height="7" rx="1.6" fill="currentColor" /><rect x={x + 1} y={y + 1} width="5" height="5" rx="1.1" fill="#fff" /><rect x={x + 2} y={y + 2} width="3" height="3" rx=".7" fill="currentColor" /></g>
  );
  return (
    <svg className="pg-qrsvg" viewBox={`-1 -1 ${n + 2} ${n + 2}`} aria-label="UPI QR code (prototype)">
      <rect x="-1" y="-1" width={n + 2} height={n + 2} rx="2" fill="#fff" />
      {cells.map(([x, y]) => <rect key={`${x}.${y}`} x={x + 0.08} y={y + 0.08} width=".84" height=".84" rx=".25" fill="currentColor" />)}
      {eye(0, 0)}{eye(n - 7, 0)}{eye(0, n - 7)}
    </svg>
  );
}
