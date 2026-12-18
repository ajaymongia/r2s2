/** Bottom-navigation icons: Phosphor, duotone when idle and filled when the tab is active. */
import { House, SquaresFour, Package, Handbag, UserCircle, PlayCircle, FlowerLotus } from "@phosphor-icons/react/dist/ssr";
import type { Icon as PhIcon } from "@phosphor-icons/react";

export type TabIconName = "home" | "categories" | "darshan" | "thakurji" | "bag" | "orders" | "account";
const MAP: Record<TabIconName, PhIcon> = { home: House, categories: SquaresFour, orders: Package, bag: Handbag, account: UserCircle, darshan: PlayCircle, thakurji: FlowerLotus };

export function TabIcon({ name, on, size = 24 }: { name: TabIconName; on?: boolean; size?: number }) {
  const C = MAP[name];
  return <C size={size} weight={on ? "fill" : "duotone"} className={"tab-ico" + (on ? " on" : "")} aria-hidden="true" />;
}
