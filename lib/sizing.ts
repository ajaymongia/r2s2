import { SIZE_TABLES, type FitSystem, type Product, type SizeRow } from "./catalog";

export type FitForm = Exclude<FitSystem, "free">;

export interface SizeResult {
  form: FitForm;
  heightIn: number;
  row: SizeRow | null;
  between: boolean; // within 0.15″ of the next size up
  next?: SizeRow;
  advice: string;
}

/** Recommend a size from idol height (inches). Base to head, crown excluded. */
export function findSize(form: FitForm, heightIn: number): SizeResult {
  const rows = SIZE_TABLES[form].rows;
  const h = Math.round(heightIn * 100) / 100;
  const idx = rows.findIndex((r) => h >= r.min && h < r.max + 0.001);
  if (idx === -1) {
    const tooSmall = h < rows[0].min;
    return {
      form, heightIn: h, row: null, between: false,
      advice: tooSmall
        ? "Smaller than our smallest size. Send us a photo on WhatsApp and we will make one to measure."
        : "Larger than our biggest size. We make temple sizes to order: send us a photo on WhatsApp.",
    };
  }
  const row = rows[idx];
  const next = rows[idx + 1];
  const between = !!next && row.max - h <= 0.15;
  return {
    form, heightIn: h, row, between, next,
    advice: between
      ? `Right at the edge of size ${row.size}. Choose ${next.size} if your Thakurji wears layers in winter; our Fit Promise covers an exchange either way.`
      : `Size ${row.size} fits ${row.min}–${row.max}″. ${row.market ? `Sellers often call this ${row.market}, but their numbers disagree, so we size by inches.` : ""}`,
  };
}

/** Does a product fit a given Thakurji? Returns the size to pre-select, or null. */
export function sizeFor(p: Product, fit: FitSystem, heightIn: number): string | null {
  if (p.fit === "free") return "Free";
  if (p.fit === "mukut") {
    const r = findSize("mukut", heightIn).row;
    return r && p.sizes.includes(r.size) ? r.size : null;
  }
  if (p.fit !== fit) return null;
  const r = findSize(p.fit, heightIn).row;
  return r && p.sizes.includes(r.size) ? r.size : null;
}
