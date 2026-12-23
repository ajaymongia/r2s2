import { notFound, redirect } from "next/navigation";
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
  const p = bySlug(slug);
  if (!p) notFound();
  if (p.slug !== slug) redirect(`/app/p/${p.slug}`);
  return <PView slug={slug} />;
}
