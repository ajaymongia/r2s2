"use client";
import { useState } from "react";
import { OrderList, useOrderRows, type Filter } from "../OrderList";

export default function OrdersPage() {
  const rows = useOrderRows();
  const [filter, setFilter] = useState<Filter>("all");
  const n = { all: rows.length, active: rows.filter((r) => r.st < 3).length, done: rows.filter((r) => r.st === 3).length };
  return (
    <>
      <header className="acw-head"><h1>Orders</h1><p>Every order placed with this mobile number.</p></header>
      <div className="acw-tabs" role="tablist">
        {([["all", "All"], ["active", "In progress"], ["done", "Delivered"]] as const).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l}<i>{n[k]}</i></button>
        ))}
      </div>
      <OrderList filter={filter} />
      <a href="/info/contact" className="acw-help">Need help with an order? Exchanges under the Fit Promise, delivery questions. <u>Contact us</u></a>
    </>
  );
}
