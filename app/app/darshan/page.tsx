"use client";
import { burst as petalBurst, burstFrom } from "@/components/motion/petals";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/DuoIcon";
import { POSTS, type Post } from "@/lib/community";
import { bySlug, sizeLabel } from "@/lib/catalog";
import { money } from "@/lib/money";
import { Sheet, fitsThakurji, useT, device } from "../_components/ui";

export default function Darshan() {
  const s = useStore();
  const t = useT();
  const feed = useRef<HTMLDivElement>(null);
  const [liked, setLiked] = useState<string[]>([]);
  const [burst, setBurst] = useState<string | null>(null);
  const [shop, setShop] = useState<Post | null>(null);
  const [tab, setTab] = useState<"foryou" | "mine">("foryou");
  const lastTap = useRef(0);

  useEffect(() => {
    const id = location.hash.slice(1);
    if (id) document.getElementById("d-" + id)?.scrollIntoView();
  }, []);

  const posts = tab === "mine" && s.active ? POSTS.filter((p) => p.deity === s.active!.deity) : POSTS;
  const like = (id: string, force?: boolean) => setLiked((x) => (x.includes(id) ? (force ? x : x.filter((y) => y !== id)) : [...x, id]));
  const tap = (id: string, e: React.MouseEvent) => {
    const n = Date.now();
    if (n - lastTap.current < 320) {
      like(id, true); setBurst(id); setTimeout(() => setBurst(null), 800);
      petalBurst(e.clientX, e.clientY, { host: device(), count: 22, power: 9, spread: 1.6, kinds: ["heart", "heart", "rose", "marigold", "gold"] });
    }
    lastTap.current = n;
  };

  return (
    <div className="m-dz">
      <Link href="/app" className="m-dz-back" aria-label={t("Back", "वापस")}><Icon name="chevronLeft" size={24} /></Link>
      <div className="m-dz-top">
        <button className={tab === "foryou" ? "on" : ""} onClick={() => { setTab("foryou"); feed.current?.scrollTo({ top: 0 }); }}>{t("For you", "आपके लिए")}</button>
        <button className={tab === "mine" ? "on" : ""} onClick={() => { setTab("mine"); feed.current?.scrollTo({ top: 0 }); }} disabled={!s.active}>{s.active ? s.active.name : t("My Thakurji", "मेरे ठाकुर जी")}</button>
      </div>
      <div className="m-dz-feed" ref={feed}>
        {posts.map((p) => {
          const on = liked.includes(p.id);
          const first = bySlug(p.products[0]);
          return (
            <article key={p.id} id={"d-" + p.id} className="m-dz-item">
              <div className="m-dz-media" onClick={(e) => tap(p.id, e)}>
                <Image src={p.img} alt={p.caption} fill sizes="(max-width: 600px) 100vw, 430px" />
                {burst === p.id && <span className="m-dz-burst"><Icon name="heart" size={96} fill="currentColor" /></span>}
              </div>
              <div className="m-dz-side">
                <button className={on ? "on" : ""} onClick={(e) => { if (!on) burstFrom(e.currentTarget, { host: device(), count: 12, power: 6, kinds: ["heart", "heart", "rose"] }); like(p.id); }} aria-label="Like" aria-pressed={on}><Icon name="heart" size={28} fill={on ? "currentColor" : "none"} /><span>{(p.likes + (on ? 1 : 0)).toLocaleString("en-IN")}</span></button>
                <button onClick={() => { s.toggleWish(p.products[0]); s.notify(s.wishlist.includes(p.products[0]) ? t("Removed from saved", "हटाया") : t("Look saved to Thakurji", "सहेजा गया")); }} aria-label="Save look"><Icon name="lotus" size={28} /><span>{t("Save", "सहेजें")}</span></button>
                <button onClick={async () => { try { await navigator.clipboard.writeText(location.origin + "/app/darshan#" + p.id); s.notify(t("Link copied", "लिंक कॉपी हुआ")); } catch { /* blocked */ } }} aria-label="Share"><Icon name="share" size={26} /><span>{t("Share", "शेयर")}</span></button>
              </div>
              <div className="m-dz-copy">
                <div className="m-dz-by"><span className="m-dz-av">{p.by[0]}</span><b>{p.by}</b><span>· {p.place} · {p.when}</span></div>
                <p>{p.caption}</p>
                <button className="m-dz-shop" onClick={() => setShop(p)}>
                  {first && <span className="m-dz-thumb"><Image src={first.images[0]} alt="" fill sizes="40px" /></span>}
                  <span><b>{t("Shop this look", "यह श्रृंगार खरीदें")}</b>{p.products.length} {t(p.products.length === 1 ? "piece" : "pieces", "चीज़ें")}{first ? ` · ${t("from", "से")} ${money(Math.min(...p.products.map((x) => bySlug(x)?.price ?? 0)), s.currency)}` : ""}</span>
                  <Icon name="chevronRight" size={18} />
                </button>
              </div>
            </article>
          );
        })}
        <div className="m-dz-end">
          <Icon name="camera" size={28} />
          <b>{t("Share your Thakurji’s poshak", "अपने ठाकुर जी की पोशाक साझा करें")}</b>
          <p>{t("Tag the pieces you used. Featured homes get a karigar-made gift each month.", "हर महीने चुने गए घरों को उपहार।")}</p>
          <button className="m-btn light" onClick={() => s.notify(t("Uploads open with the launch", "लॉन्च पर शुरू होगा"))}><Icon name="plus" size={16} /> {t("Post a darshan", "दर्शन पोस्ट करें")}</button>
        </div>
      </div>

      <Sheet open={!!shop} onClose={() => setShop(null)} title={t("In this look", "इस श्रृंगार में")} dark>
        {shop && (
          <div className="m-list">
            {shop.products.map((slug) => {
              const p = bySlug(slug);
              if (!p) return null;
              const f = fitsThakurji(p, s.active);
              return (
                <div key={slug} className="m-list-row prod">
                  <Link href={`/app/p/${slug}`} className="m-list-img"><Image src={p.images[0]} alt="" fill sizes="64px" /></Link>
                  <Link href={`/app/p/${slug}`}><b>{p.name}</b><em>{money(p.price, s.currency)}{s.active && p.fit !== "free" ? (f ? ` · ${t("fits", "नाप")} ${s.active.name} (${sizeLabel(p.fit, f)})` : ` · ${t("other sizes", "अन्य नाप")}`) : ""}</em></Link>
                  <button className="m-add" aria-label={`Add ${p.name}`} onClick={(e) => {
                    if (p.fit !== "free" && !f) { location.href = `/app/p/${slug}`; return; }
                    s.add(slug, f && f !== "Free" ? f : undefined, p.colors?.[0]?.name, 1);
                    burstFrom(e.currentTarget, { host: device(), count: 16, power: 7 });
                    s.notify(t(`${p.name} added to bag`, "बैग में डाला"));
                  }}><Icon name="plus" size={18} /></button>
                </div>
              );
            })}
          </div>
        )}
      </Sheet>
    </div>
  );
}
