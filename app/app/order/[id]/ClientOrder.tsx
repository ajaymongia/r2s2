"use client";
import { useEffect, useState } from "react";
import type { Order } from "@/lib/orders";
import { loadOrder } from "@/lib/orderCache";
import { AppOrderView, Missing } from "./View";

export function ClientOrder({ id }: { id: string }) {
  const [state, setState] = useState<{ o: Order | null } | null>(null);
  useEffect(() => { setState({ o: loadOrder(id) }); }, [id]);
  if (!state) return <div style={{ minHeight: "60vh" }} />;
  return state.o ? <AppOrderView o={state.o} /> : <Missing id={id} />;
}
