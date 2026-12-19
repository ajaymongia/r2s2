import type { PlacedOrder } from "@/components/Store";
import type { Order } from "@/lib/orders";

/* Where an order is, worked out from its age and promised date. A real build reads this from the courier. */
export const STAGES = ["Confirmed", "Hand-finishing", "On the way", "Delivered"] as const;
export function stageOf(o: PlacedOrder, full: Order | null) {
  const placed = new Date(o.date).getTime();
  const eta = full ? new Date(full.eta).getTime() : placed + 4 * 86_400_000;
  const now = Date.now();
  if (now >= eta) return 3;
  const p = (now - placed) / Math.max(1, eta - placed);
  return p < 0.08 ? 0 : p < 0.55 ? 1 : 2;
}
export const etaOf = (o: PlacedOrder, full: Order | null) => new Date(full ? full.eta : new Date(o.date).getTime() + 4 * 86_400_000);
