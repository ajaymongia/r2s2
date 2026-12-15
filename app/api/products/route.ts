import { NextResponse } from "next/server";
import { PRODUCTS, collectionBySlug, type DeityId } from "@/lib/catalog";

/** GET /api/products?collection=winter&deity=laddu-gopal&category=poshak&size=4&max=2000&sort=price-asc */
export function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  let list = PRODUCTS;
  const col = q.get("collection");
  if (col) list = list.filter(collectionBySlug(col)?.match ?? (() => false));
  const deity = q.get("deity") as DeityId | null;
  if (deity) list = list.filter((p) => p.deities.includes(deity));
  const cat = q.get("category");
  if (cat) list = list.filter((p) => p.category === cat);
  const size = q.get("size");
  if (size) list = list.filter((p) => p.sizes.includes(size) || p.fit === "free");
  const max = Number(q.get("max"));
  if (max) list = list.filter((p) => p.price <= max);
  const sort = q.get("sort");
  if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
  return NextResponse.json({ count: list.length, products: list });
}
