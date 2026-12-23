import Link from "next/link";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { LINES, PRODUCTS, bySlug, deityName, type Product, CATEGORIES } from "@/lib/catalog";
import { POSTS, REVIEWS } from "@/lib/community";
import { upcoming } from "@/lib/festivals";
import { Icon } from "@/components/Icon";
import { ProductView } from "./ProductView";
import { Reviews } from "./Reviews";
import { RecentlyViewed } from "../../_components/Shop";
import { ProductCard } from "../../_components/ProductCard";
import { Rail } from "../../_components/Rail";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  return p ? { title: p.name, description: p.tagline } : { title: "Not found" };
}

export const revalidate = 3600;

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();
  if (p.slug !== slug) permanentRedirect(`/products/${p.slug}`);

  const pairs = (p.pairsWith ?? []).map((s) => bySlug(s)).filter(Boolean) as Product[];
  const more = PRODUCTS.filter((x) => x.slug !== p.slug && !pairs.includes(x) && (x.category === p.category || x.deities.some((d) => p.deities.includes(d)))).slice(0, 8);
  const posts = POSTS.filter((x) => x.products.includes(p.slug) || p.deities.includes(x.deity)).slice(0, 4);
  const reviews = REVIEWS.filter((r) => p.deities.includes(r.deity)).concat(REVIEWS.filter((r) => !p.deities.includes(r.deity))).slice(0, 5);
  const fest = upcoming().slice(0, 3).map((f) => ({ name: f.name, date: f.date }));
  const d0 = p.deities[0];

  return (
    <>
      <nav className="crumbs pdp-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span>
        <Link href={`/collections/${p.category}`}>{CATEGORIES.find((c) => c.id === p.category)?.name}</Link><span>/</span>
        {p.category === "poshak" && <><Link href={`/collections/${d0}`}>{deityName(d0)}</Link><span>/</span><Link href={`/collections/${p.line}`}>{LINES[p.line].name}</Link><span>/</span></>}
        <span aria-current="page">{p.name}</span>
      </nav>
      <ProductView p={p} festivals={fest} />

      <section className="making">
        <div className="making-img"><Image src={p.karigar.craft.includes("zari") ? "/img/cr-yellow.jpg" : "/img/cr-hands.jpg"} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" /></div>
        <div className="making-copy">
          <p className="eyebrow">The karigar card</p>
          <h2>{p.karigar.workshop}, {p.karigar.place.split(",")[0]}</h2>
          <p className="lede">{p.story}</p>
          <dl className="kcard">
            <div><dt>Lead karigar</dt><dd>{p.karigar.lead}</dd></div>
            <div><dt>Craft</dt><dd>{p.karigar.craft}</dd></div>
            <div><dt>Workshop</dt><dd>{p.karigar.place}</dd></div>
            <div><dt>Making time</dt><dd>{p.karigar.days} days by hand</dd></div>
          </dl>
          {p.price >= 2000 && <p className="making-video"><Icon name="video" size={18} /> Pieces above ₹2,000 ship with a short dispatch video of your piece being checked and packed.</p>}
        </div>
      </section>

      {pairs.length > 0 && (
        <section className="sec">
          <header className="sec-head split"><div><p className="eyebrow">Complete the shringar</p><h2>Worn with</h2></div></header>
          <div className="pairs">{pairs.map((x) => <ProductCard key={x.slug} p={x} />)}</div>
        </section>
      )}

      <Reviews p={p} reviews={reviews} />

      {posts.length > 0 && (
        <section className="sec">
          <header className="sec-head split">
            <div><p className="eyebrow">Aaj ka shringar</p><h2>In your homes</h2></div>
            <Link href="/app/darshan" className="link-arrow">See all in the app <Icon name="arrowRight" size={18} /></Link>
          </header>
          <div className="pdp-ugc">
            {posts.map((x) => (
              <figure key={x.id}>
                <div className="pdp-ugc-img"><Image src={x.img} alt={x.caption} fill sizes="(max-width: 900px) 50vw, 25vw" /></div>
                <figcaption><b>{x.by}, {x.place}</b>{x.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <RecentlyViewed exclude={p.slug} />

      {more.length > 0 && (
        <section className="sec">
          <header className="sec-head split"><div><p className="eyebrow">For the same Thakurji</p><h2>You may also like</h2></div></header>
          <Rail label="You may also like">{more.map((x) => <div role="listitem" className="rail-item" key={x.slug}><ProductCard p={x} /></div>)}</Rail>
        </section>
      )}
    </>
  );
}
