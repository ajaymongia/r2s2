import { NextResponse } from "next/server";
import { findSize, type FitForm } from "@/lib/sizing";
import { PRODUCTS } from "@/lib/catalog";

const FORMS: FitForm[] = ["seated", "standing", "devi", "mukut"];

/** POST /api/size-finder { form: "seated", height: 3.8, unit: "in" | "cm" } */
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const form = body.form as FitForm;
  const raw = Number(body.height);
  if (!FORMS.includes(form) || !Number.isFinite(raw) || raw <= 0) {
    return NextResponse.json({ error: "Send form (seated, standing, devi or mukut) and a height." }, { status: 400 });
  }
  const heightIn = body.unit === "cm" ? raw / 2.54 : raw;
  const result = findSize(form, heightIn);
  const fits = result.row ? PRODUCTS.filter((p) => p.fit === form && p.sizes.includes(result.row!.size)).length : 0;
  return NextResponse.json({ ...result, productsThatFit: fits });
}
