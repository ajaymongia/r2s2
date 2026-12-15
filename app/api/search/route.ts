import { NextResponse } from "next/server";
import { PRODUCTS, DEITIES, COLLECTIONS, LINES } from "@/lib/catalog";

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, "");

/** GET /api/search?q=velvet  ·  matches English, Hindi, deity, fabric and craft */
export function GET(req: Request) {
  const q = norm(new URL(req.url).searchParams.get("q") ?? "").trim();
  if (!q) return NextResponse.json({ products: [], collections: [] });
  const terms = q.split(/\s+/);
  const scored = PRODUCTS.map((p) => {
    const hay = norm([p.name, p.hindi, p.tagline, p.fabric, p.work, p.karigar.craft, p.karigar.place, LINES[p.line].name, ...p.deities.map((d) => DEITIES.find((x) => x.id === d)?.name ?? ""), ...p.occasions, p.category].join(" "));
    const score = terms.reduce((s, t) => s + (hay.includes(t) ? (norm(p.name).includes(t) ? 3 : 1) : -5), 0);
    return { p, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).map((x) => x.p);
  const collections = COLLECTIONS.filter((c) => terms.every((t) => norm(c.title + " " + (c.hindi ?? "") + " " + c.slug).includes(t))).slice(0, 4)
    .map(({ slug, title, hindi, img }) => ({ slug, title, hindi, img }));
  return NextResponse.json({ products: scored.slice(0, 8), collections });
}
