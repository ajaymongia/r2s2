"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { useStore } from "@/components/Store";
import { money } from "@/lib/money";
import type { Product } from "@/lib/catalog";

const POPULAR = ["Makhmal", "Dukul", "Gulab ittar", "Chandan", "Durga Maa", "Navratri", "R2S2 Special"];

export function SearchPanel({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [res, setRes] = useState<{ products: Product[]; collections: { slug: string; title: string; hindi?: string; img: string }[] } | null>(null);
  const inp = useRef<HTMLInputElement>(null);
  const { currency } = useStore();

  useEffect(() => { inp.current?.focus(); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  useEffect(() => {
    if (!q.trim()) return;
    const ctl = new AbortController();
    const t = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: ctl.signal }).then((r) => r.json()).then(setRes).catch(() => {});
    }, 140);
    return () => { clearTimeout(t); ctl.abort(); };
  }, [q]);

  const showing = q.trim() ? res : null;

  return (
    <div className="w-search">
      <div className="w-search-in">
        <div className="w-search-field">
          <Icon name="search" />
          <input ref={inp} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search poshak, ittar, a festival, a fabric…" aria-label="Search" />
          <button onClick={onClose} className="w-search-x">Close</button>
        </div>
        {!showing && (
          <div className="w-search-pop">
            <span>Often searched</span>
            {POPULAR.map((p) => <button key={p} onClick={() => setQ(p)}>{p}</button>)}
          </div>
        )}
        {showing && (
          <div className="w-search-res">
            {showing.collections.length > 0 && (
              <div className="w-search-cols">
                {showing.collections.map((c) => (
                  <Link key={c.slug} href={`/collections/${c.slug}`}><span>{c.title}</span><Icon name="arrowRight" size={16} /></Link>
                ))}
              </div>
            )}
            {showing.products.length === 0 && (
              <div className="w-search-none">
                <p className="w-search-empty">Nothing for “{q}” yet. Try a fabric, a festival or a Thakurji’s name.</p>
                <div className="w-search-pop"><span>Often searched</span>{POPULAR.map((p) => <button key={p} onClick={() => setQ(p)}>{p}</button>)}</div>
              </div>
            )}
            <div className="w-search-grid">
              {showing.products.map((p) => (
                <Link key={p.slug} href={`/products/${p.slug}`} className="w-search-item">
                  <span className="w-search-img"><Image src={p.images[0]} alt="" fill sizes="120px" /></span>
                  <span><b>{p.name}</b><em>{money(p.price, currency)}</em></span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
