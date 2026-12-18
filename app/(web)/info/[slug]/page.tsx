import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";

import { PAGES } from "@/lib/help";

export function generateStaticParams() { return Object.keys(PAGES).map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pg = PAGES[slug];
  return { title: pg ? `${pg.title} · R2S2` : "R2S2" };
}

export default async function Info({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pg = PAGES[slug];
  if (!pg) notFound();
  return (
    <div className="info">
      <aside className="info-nav" aria-label="Help pages">
        {Object.entries(PAGES).map(([k, v]) => <Link key={k} href={`/info/${k}`} className={k === slug ? "on" : ""}>{v.title}</Link>)}
        <Link href="/size-guide">Size guide</Link>
        <Link href="/festivals">Order-by dates</Link>
        <Link href="/our-story">Our story</Link>
      </aside>
      <article className="info-body">
        <p className="eyebrow">{pg.eyebrow}</p>
        <h1>{pg.title}</h1>
        <p className={"info-lede" + (pg.draft ? " draft" : "")}>{pg.lede}</p>
        {pg.blocks.map((b, k) => (
          <section key={k} className="info-block" data-reveal>
            {b.h && <h2>{b.h}</h2>}
            {b.p?.map((x) => <p key={x}>{x}</p>)}
            {b.list && <ul>{b.list.map((x) => <li key={x}><Icon name="check" size={16} stroke={2} />{x}</li>)}</ul>}
            {b.qa && <div className="info-qa">{b.qa.map(([q, a]) => <details key={q}><summary>{q}<Icon name="plus" size={18} /></summary><p>{a}</p></details>)}</div>}
          </section>
        ))}
        {slug === "shipping" && <Link href="/festivals" className="link-arrow">See the festival order-by dates <Icon name="arrowRight" size={18} /></Link>}
        {slug === "returns" && <Link href="/size-guide" className="link-arrow">Measure your Thakurji <Icon name="arrowRight" size={18} /></Link>}
      </article>
    </div>
  );
}
