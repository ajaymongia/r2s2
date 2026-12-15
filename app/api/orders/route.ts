import { NextResponse } from "next/server";
import { createOrder, OrderError } from "@/lib/orders";

/** POST /api/orders · prices are always recomputed on the server from the catalogue */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const order = createOrder(body);
    return NextResponse.json(order, { status: 201 });
  } catch (e) {
    const msg = e instanceof OrderError ? e.message : "Could not place the order.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
