import { getOrder } from "@/lib/orders";
import { AppOrderView } from "./View";
import { ClientOrder } from "./ClientOrder";

export const dynamic = "force-dynamic";

export default async function AppOrder({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const o = getOrder(id);
  return o ? <AppOrderView o={o} /> : <ClientOrder id={id} />;
}
