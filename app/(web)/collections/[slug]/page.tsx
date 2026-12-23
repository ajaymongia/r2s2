import Link from "next/link";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { COLLECTIONS, CATEGORIES, DEITIES, PRODUCTS, collectionBySlug } from "@/lib/catalog";
import { CollectionView } from "./CollectionView";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = collectionBySlug(slug);
  return { title: c ? c.title : "Collection", description: c?.blurb };
}

export default async function CollectionPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const { slug } = await params;
  const sp = await searchParams;
  const c = collectionBySlug(slug);
  if (!c) notFound();
  if (c.slug !== slug) permanentRedirect(`/collections/${c.slug}`);
  const items = PRODUCTS.filter(c.match);
  const isDeity = DEITIES.some((d) => d.id === slug);
  const related = isDeity
    ? CATEGORIES.filter((cat) => items.some((p) => p.category === cat.id)).map((cat) => ({ href: `/collections/${cat.id}`, label: cat.name }))
    : DEITIES.filter((d) => items.some((p) => p.deities.includes(d.id))).map((d) => ({ href: `/collections/${d.id}`, label: d.name }));

  return (
    <>
      <section className="col-hero">
        <div className="col-hero-copy">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/collections/all">Shop</Link><span>/</span><span aria-current="page">{c.title}</span></nav>
          <p className="eyebrow">{c.eyebrow}</p>
          <h1>{c.title}{c.hindi && <span className="deva">{c.hindi}</span>}</h1>
          <p className="lede">{c.blurb}</p>
          {related.length > 1 && (
            <div className="col-related">
              {related.map((r) => <Link key={r.href} href={r.href}>{r.label}</Link>)}
            </div>
          )}
        </div>
        <div className="col-hero-img"><Image src={c.img} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" priority /></div>
      </section>
      <CollectionView products={items} initialFit={sp.fit} initialSize={sp.size} />
    </>
  );
}
