import { notFound } from "next/navigation";
import { PRODUCTS, bySlug } from "@/lib/catalog";
import { PView } from "./PView";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  return { title: p ? `${p.name} · App` : "App" };
}

export default async function AppProduct({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!bySlug(slug)) notFound();
  return <PView slug={slug} />;
}
