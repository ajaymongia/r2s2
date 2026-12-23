/* In-memory order store for the local prototype (resets when the server restarts). */
import { bySlug, priceFor } from "./catalog";
import { shipping, type Currency } from "./money";

export interface OrderLine { slug: string; size?: string; color?: string; qty: number }
export interface Order {
  id: string;
  createdAt: string;
  lines: (OrderLine & { name: string; price: number; img: string })[];
  contact: { name: string; phone: string; email?: string };
  address: { line1: string; city: string; pin: string; country: string };
  payment: "upi" | "card" | "emi" | "netbanking" | "cod";
  currency: Currency;
  gift?: { note: string; hidePrices: boolean } | null;
  subtotal: number;
  shipping: number;
  codFee: number;
  total: number;
  eta: string;
  channel: "web" | "app";
}

const g = globalThis as unknown as { __r2s2Orders?: Map<string, Order> };
const store = (g.__r2s2Orders ??= new Map<string, Order>());

export class OrderError extends Error {}

export function createOrder(input: {
  lines: OrderLine[]; contact: Order["contact"]; address: Order["address"]; payment: Order["payment"];
  currency: Currency; gift?: Order["gift"]; channel?: "web" | "app";
}): Order {
  if (!input.lines?.length) throw new OrderError("Your bag is empty.");
  if (!input.contact?.name?.trim() || !/^[+\d][\d\s-]{6,}$/.test(input.contact?.phone ?? "")) throw new OrderError("Please add a name and a valid phone number.");
  if (!input.address?.line1?.trim() || !input.address?.city?.trim()) throw new OrderError("Please add a delivery address.");

  const lines = input.lines.map((l) => {
    const p = bySlug(l.slug);
    if (!p) throw new OrderError(`Unknown product: ${l.slug}`);
    if (l.size && !p.sizes.includes(l.size)) throw new OrderError(`${p.name} is not made in size ${l.size}.`);
    return { ...l, slug: p.slug, qty: Math.max(1, Math.min(9, Math.floor(l.qty || 1))), name: p.name, price: priceFor(p, l.size), img: p.images[0] };
  });
  const hasCustom = lines.some((l) => bySlug(l.slug)?.madeToOrder);
  if (input.payment === "cod" && (input.currency !== "INR" || hasCustom)) {
    throw new OrderError("Pay on delivery is available in India only, and not for made-to-order pieces.");
  }
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const ship = shipping(subtotal, input.currency);
  const codFee = input.payment === "cod" ? 49 : 0;
  const days = input.currency === "INR" ? (hasCustom ? 14 : 4) : hasCustom ? 18 : 8;
  const eta = new Date(Date.now() + days * 86_400_000).toISOString();
  const id = "R2S2-" + Math.random().toString(36).slice(2, 7).toUpperCase();
  const order: Order = {
    id, createdAt: new Date().toISOString(), lines, contact: input.contact, address: input.address, payment: input.payment,
    currency: input.currency, gift: input.gift ?? null, subtotal, shipping: ship, codFee, total: subtotal + ship + codFee, eta,
    channel: input.channel ?? "web",
  };
  store.set(id, order);
  return order;
}

export const getOrder = (id: string) => store.get(id);
