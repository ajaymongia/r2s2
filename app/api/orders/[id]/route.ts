import { NextResponse } from "next/server";
import { getOrder } from "@/lib/orders";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const o = getOrder(id);
  return o ? NextResponse.json(o) : NextResponse.json({ error: "Not found" }, { status: 404 });
}
