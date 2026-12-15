import { getOrder } from "@/lib/orders";
import { OrderView } from "./View";
import { ClientOrder } from "./ClientOrder";

export const dynamic = "force-dynamic";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const o = getOrder(id);
  return o ? <OrderView o={o} /> : <ClientOrder id={id} />;
}
