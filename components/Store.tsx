"use client";
/* One store for both surfaces: the bag, wishlist and "My Thakurji" profile carry between web and app. */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { bySlug, priceFor, type DeityId, type FitSystem } from "@/lib/catalog";
import type { Currency } from "@/lib/money";
import { usePathname } from "next/navigation";

export interface Thakurji { id: string; deity: DeityId; name: string; fit: Exclude<FitSystem, "free" | "mukut">; heightIn: number }
export interface CartItem { key: string; slug: string; size?: string; color?: string; qty: number }
export interface Address { id: string; kind: "Home" | "Work" | "Other"; name: string; phone: string; line1: string; area: string; city: string; state: string; pin: string }
export interface PlacedOrder { id: string; total: number; currency: Currency; date: string; slugs: string[] }

interface State {
  cart: CartItem[];
  wishlist: string[];
  thakurjis: Thakurji[];
  activeId?: string;
  currency: Currency;
  lang: "en" | "hi";
  orders: PlacedOrder[];
  onboarded: boolean;
  reminders: { festivals: boolean; weekly: boolean; season: boolean };
  user?: { name: string; phone: string; email?: string };
  addresses: Address[];
  addressId?: string;
  upi: string[];
  /** Each signed-in number keeps its own orders, addresses and UPI IDs on this device. Guests see none of them. */
  vault?: Record<string, Personal>;
}
type Personal = Pick<State, "orders" | "addresses" | "addressId" | "upi"> & { user: NonNullable<State["user"]> };
const NONE = { orders: [] as PlacedOrder[], addresses: [] as Address[], addressId: undefined as string | undefined, upi: [] as string[] };

const DEFAULT: State = {
  cart: [], wishlist: [], thakurjis: [], currency: "INR", lang: "en", orders: [], onboarded: false, addresses: [], upi: [],
  reminders: { festivals: true, weekly: false, season: true },
};

interface Ctx extends State {
  ready: boolean;
  active?: Thakurji;
  count: number;
  subtotal: number;
  add: (slug: string, size?: string, color?: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clearCart: () => void;
  toggleWish: (slug: string) => void;
  saveThakurji: (t: Omit<Thakurji, "id"> & { id?: string }) => Thakurji;
  removeThakurji: (id: string) => void;
  setActive: (id: string) => void;
  setCurrency: (c: Currency) => void;
  setLang: (l: "en" | "hi") => void;
  addOrder: (o: PlacedOrder) => void;
  setOnboarded: (v: boolean) => void;
  setReminder: (k: keyof State["reminders"], v: boolean) => void;
  signIn: (u: { name: string; phone: string; email?: string }) => void;
  address?: Address;
  saveAddress: (a: Omit<Address, "id"> & { id?: string }) => Address;
  removeAddress: (id: string) => void;
  setAddress: (id: string) => void;
  addUpi: (id: string) => void;
  removeUpi: (id: string) => void;
  signOut: () => void;
  /** The saved profile for a number that has signed in on this device before. */
  knownUser: (phone: string) => State["user"];
  bagOpen: boolean;
  setBagOpen: (v: boolean) => void;
  toast: string | null;
  notify: (msg: string) => void;
}

const StoreCtx = createContext<Ctx | null>(null);
const KEY = "r2s2.store.v1";

/** Saved bags and wishlists can hold pieces that have since left the range: drop them on load. */
function clean(saved: Partial<State>): State {
  const st: State = { ...DEFAULT, ...saved };
  /* Saved bags and wishlists from before the catalogue update move to the matching new piece, in a size it is made in */
  const cart = (st.cart ?? []).flatMap((c) => {
    const p = bySlug(c.slug);
    if (!p) return [];
    const size = c.size && p.sizes.includes(c.size) ? c.size : p.sizes.length === 1 || p.sizePrices ? p.sizes[0] : undefined;
    return [{ ...c, slug: p.slug, size, key: c.slug === p.slug && size === c.size ? c.key : `${p.slug}|${size ?? ""}|${c.color ?? ""}` }];
  });
  const wishlist = Array.from(new Set((st.wishlist ?? []).map((w) => bySlug(w)?.slug).filter((w): w is string => !!w)));
  return { ...st, cart, wishlist };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(DEFAULT);
  const [ready, setReady] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const tRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage once on mount
      if (raw) setS(clean(JSON.parse(raw)));
    } catch {}
    setReady(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY && e.newValue) setS(clean(JSON.parse(e.newValue)));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(s));
  }, [s, ready]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (tRef.current) clearTimeout(tRef.current);
    tRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const add = useCallback((slug: string, size?: string, color?: string, qty = 1) => {
    const key = [slug, size ?? "", color ?? ""].join("|");
    setS((p) => {
      const ex = p.cart.find((c) => c.key === key);
      const cart = ex ? p.cart.map((c) => (c.key === key ? { ...c, qty: Math.min(9, c.qty + qty) } : c)) : [...p.cart, { key, slug, size, color, qty }];
      return { ...p, cart };
    });
  }, []);

  /* The app is for India: prices there are always in ₹. The website keeps its own currency choice. */
  const inApp = (usePathname() ?? "").startsWith("/app");

  const api = useMemo<Ctx>(() => {
    const active = s.thakurjis.find((t) => t.id === s.activeId) ?? s.thakurjis[0];
    const address = s.addresses.find((x) => x.id === s.addressId) ?? s.addresses[0];
    return {
      ...s, currency: inApp ? "INR" : s.currency, ready, active, address, bagOpen, setBagOpen, toast, notify, add,
      count: s.cart.reduce((n, c) => n + c.qty, 0),
      subtotal: s.cart.reduce((n, c) => n + (() => { const p = bySlug(c.slug); return p ? priceFor(p, c.size) : 0; })() * c.qty, 0),
      setQty: (key, qty) => setS((p) => ({ ...p, cart: qty <= 0 ? p.cart.filter((c) => c.key !== key) : p.cart.map((c) => (c.key === key ? { ...c, qty: Math.min(9, qty) } : c)) })),
      remove: (key) => setS((p) => ({ ...p, cart: p.cart.filter((c) => c.key !== key) })),
      clearCart: () => setS((p) => ({ ...p, cart: [] })),
      toggleWish: (slug) => setS((p) => ({ ...p, wishlist: p.wishlist.includes(slug) ? p.wishlist.filter((w) => w !== slug) : [...p.wishlist, slug] })),
      saveThakurji: (t) => {
        const item: Thakurji = { ...t, id: t.id ?? Math.random().toString(36).slice(2, 8) };
        setS((p) => {
          const exists = p.thakurjis.some((x) => x.id === item.id);
          return { ...p, thakurjis: exists ? p.thakurjis.map((x) => (x.id === item.id ? item : x)) : [...p.thakurjis, item], activeId: item.id };
        });
        return item;
      },
      removeThakurji: (id) => setS((p) => ({ ...p, thakurjis: p.thakurjis.filter((x) => x.id !== id), activeId: p.activeId === id ? undefined : p.activeId })),
      setActive: (id) => setS((p) => ({ ...p, activeId: id })),
      setCurrency: (currency) => setS((p) => ({ ...p, currency })),
      setLang: (lang) => setS((p) => ({ ...p, lang })),
      addOrder: (o) => setS((p) => ({ ...p, orders: [o, ...p.orders] })),
      setOnboarded: (onboarded) => setS((p) => ({ ...p, onboarded })),
      setReminder: (k, v) => setS((p) => ({ ...p, reminders: { ...p.reminders, [k]: v } })),
      signIn: (user) => setS((p) => {
        if (p.user?.phone === user.phone) return { ...p, user }; // profile edit
        const vault = { ...(p.vault ?? {}) };
        if (p.user) vault[p.user.phone] = { user: p.user, orders: p.orders, addresses: p.addresses, addressId: p.addressId, upi: p.upi };
        const saved = vault[user.phone];
        // first sign-in on this device adopts anything left from before accounts existed
        const mine = saved ? { orders: saved.orders, addresses: saved.addresses, addressId: saved.addressId, upi: saved.upi }
          : p.user ? NONE : { orders: p.orders, addresses: p.addresses, addressId: p.addressId, upi: p.upi };
        return { ...p, ...mine, user: { ...saved?.user, ...user, email: user.email ?? saved?.user.email }, vault };
      }),
      knownUser: (phone) => (s.user?.phone === phone ? s.user : s.vault?.[phone]?.user),
      signOut: () => setS((p) => p.user ? ({
        ...p, ...NONE, user: undefined,
        vault: { ...(p.vault ?? {}), [p.user.phone]: { user: p.user, orders: p.orders, addresses: p.addresses, addressId: p.addressId, upi: p.upi } },
      }) : p),
      saveAddress: (a) => {
        const item: Address = { ...a, id: a.id ?? Math.random().toString(36).slice(2, 8) };
        setS((p) => {
          const exists = p.addresses.some((x) => x.id === item.id);
          return { ...p, addresses: exists ? p.addresses.map((x) => (x.id === item.id ? item : x)) : [...p.addresses, item], addressId: item.id };
        });
        return item;
      },
      removeAddress: (id) => setS((p) => ({ ...p, addresses: p.addresses.filter((x) => x.id !== id), addressId: p.addressId === id ? undefined : p.addressId })),
      setAddress: (id) => setS((p) => ({ ...p, addressId: id })),
      addUpi: (id) => setS((p) => ({ ...p, upi: p.upi.includes(id) ? p.upi : [...p.upi, id] })),
      removeUpi: (id) => setS((p) => ({ ...p, upi: p.upi.filter((x) => x !== id) })),
    };
  }, [s, ready, bagOpen, toast, notify, add, inApp]);

  return <StoreCtx.Provider value={api}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore outside StoreProvider");
  return c;
}
