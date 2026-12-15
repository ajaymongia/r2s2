/* Browser copy of placed orders. On serverless hosts (Vercel) the in-memory order store
   is per instance, so the order page falls back to this copy. */
import type { Order } from "./orders";

const key = (id: string) => `r2s2.order.${id}`;

export function saveOrder(o: Order) {
  try { localStorage.setItem(key(o.id), JSON.stringify(o)); } catch { /* storage full or blocked */ }
}

export function loadOrder(id: string): Order | null {
  try { const raw = localStorage.getItem(key(id)); return raw ? (JSON.parse(raw) as Order) : null; } catch { return null; }
}
