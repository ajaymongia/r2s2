/* Prices are set in INR. Abroad, we show a landed, duties-paid price in local currency (indicative rates). */
export type Currency = "INR" | "USD" | "GBP" | "CAD" | "AUD" | "AED" | "SGD";

export const CURRENCIES: Record<Currency, { country: string; perInr: number; flag: string; freeShip: number }> = {
  INR: { country: "India", perInr: 1, flag: "IN", freeShip: 999 },
  USD: { country: "United States", perInr: 1 / 88, flag: "US", freeShip: 69 },
  GBP: { country: "United Kingdom", perInr: 1 / 117, flag: "GB", freeShip: 55 },
  CAD: { country: "Canada", perInr: 1 / 63, flag: "CA", freeShip: 95 },
  AUD: { country: "Australia", perInr: 1 / 58, flag: "AU", freeShip: 105 },
  AED: { country: "UAE", perInr: 1 / 24, flag: "AE", freeShip: 250 },
  SGD: { country: "Singapore", perInr: 1 / 68, flag: "SG", freeShip: 90 },
};

/** Landed cost: abroad prices include duties and express shipping handling (DDP). */
const LANDED = 1.14;

export function convert(inr: number, cur: Currency) {
  if (cur === "INR") return inr;
  return Math.ceil(inr * CURRENCIES[cur].perInr * LANDED);
}

export function money(inr: number, cur: Currency = "INR") {
  const v = convert(inr, cur);
  return new Intl.NumberFormat(cur === "INR" ? "en-IN" : "en", {
    style: "currency", currency: cur, maximumFractionDigits: 0, minimumFractionDigits: 0,
  }).format(v);
}

export function shipping(subtotalInr: number, cur: Currency) {
  const local = convert(subtotalInr, cur);
  const free = local >= CURRENCIES[cur].freeShip;
  if (cur === "INR") return free ? 0 : 79;
  return free ? 0 : Math.ceil(1500); // flat express, INR-equivalent
}
