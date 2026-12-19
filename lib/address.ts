import type { Address } from "@/components/Store";

/** One line for headers and lists: "Gandhi Nagar, Jaipur 302015". */
export const addrShort = (a: Address) => [a.area || a.line1, [a.city, a.pin].filter(Boolean).join(" ")].filter(Boolean).join(", ");
export const addrFull = (a: Address) => [a.line1, a.area, a.city, a.state, a.pin].filter(Boolean).join(", ");
/** Numbers are kept as ten digits; older sign-ins stored "+91 98765 43210". */
export const phoneDigits = (p: string) => p.replace(/\D/g, "").slice(-10);
export const fmtPhone = (p: string) => { const d = phoneDigits(p); return d.length === 10 ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : p; };
