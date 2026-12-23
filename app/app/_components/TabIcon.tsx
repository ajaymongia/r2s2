/** Bottom-navigation icons: Phosphor, one line weight, maroon with a gold underline when active (brand book page 51). */
import { House, SquaresFour, Package, Handbag, UserCircle, PlayCircle, FlowerLotus } from "@phosphor-icons/react/dist/ssr";
import { Icon } from "@/components/Icon";
import type { Icon as PhIcon } from "@phosphor-icons/react";

export type TabIconName = "home" | "categories" | "darshan" | "thakurji" | "bag" | "orders" | "account";
const MAP: Record<TabIconName, PhIcon> = { home: House, categories: SquaresFour, orders: Package, bag: Handbag, account: UserCircle, darshan: PlayCircle, thakurji: FlowerLotus };

export function TabIcon({ name, on, size = 24 }: { name: TabIconName; on?: boolean; size?: number }) {
  const b = name === "bag" ? "bag" : name === "account" ? "user" : null;
  if (b) return <Icon name={b} size={size} className={"tab-ico" + (on ? " on" : "")} />;
  const C = MAP[name];
  return <C size={size} weight="regular" className={"tab-ico" + (on ? " on" : "")} aria-hidden="true" />;
}
