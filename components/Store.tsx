"use client";
/* One store for both surfaces: the bag, wishlist and "My Thakurji" profile carry between web and app. */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { bySlug, type DeityId, type FitSystem } from "@/lib/catalog";
import type { Currency } from "@/lib/money";

export interface Thakurji { id: string; deity: DeityId; name: string; fit: Exclude<FitSystem, "free" | "mukut">; heightIn: number }
export interface CartItem { key: string; slug: string; size?: string; color?: string; qty: number }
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
  user?: { name: string; phone: string };
}

const DEFAULT: State = {
  cart: [], wishlist: [], thakurjis: [], currency: "INR", lang: "en", orders: [], onboarded: false,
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
  signIn: (u: { name: string; phone: string }) => void;
  signOut: () => void;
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
  return { ...st, cart: (st.cart ?? []).filter((c) => !!bySlug(c.slug)), wishlist: (st.wishlist ?? []).filter((w) => !!bySlug(w)) };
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

  const api = useMemo<Ctx>(() => {
    const active = s.thakurjis.find((t) => t.id === s.activeId) ?? s.thakurjis[0];
    return {
      ...s, ready, active, bagOpen, setBagOpen, toast, notify, add,
      count: s.cart.reduce((n, c) => n + c.qty, 0),
      subtotal: s.cart.reduce((n, c) => n + (bySlug(c.slug)?.price ?? 0) * c.qty, 0),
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
      signIn: (user) => setS((p) => ({ ...p, user })),
      signOut: () => setS((p) => ({ ...p, user: undefined })),
    };
  }, [s, ready, bagOpen, toast, notify, add]);

  return <StoreCtx.Provider value={api}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore outside StoreProvider");
  return c;
}
