import { NextResponse } from "next/server";
import { upcoming, festivalInfo } from "@/lib/festivals";

export function GET() {
  const now = new Date();
  return NextResponse.json(upcoming(now).map((f) => ({ ...f, ...festivalInfo(f, now) })));
}
