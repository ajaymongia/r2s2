import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";

/* Help and policy pages. Wording comes from what the store already promises on product pages,
   the size guide and the footer. Privacy and terms are clearly marked drafts for the legal team. */
type Block = { h?: string; p?: string[]; list?: string[]; qa?: [string, string][] };
const PAGES: Record<string, { title: string; eyebrow: string; lede: string; draft?: boolean; blocks: Block[] }> = {
  faq: {
    title: "Questions, answered", eyebrow: "Help", lede: "Sizing, delivery, exchanges and how we make each piece.",
    blocks: [{ qa: [
      ["How do I measure my Thakurji?", "Measure from the base to the top of the head, leaving out the crown. Our size guide shows each form: seated, standing and Devi."],
      ["Why inches, not “No. 4”?", "Numbered sizes do not agree between sellers. One popular seller’s No. 4 is 3.4″; another’s is 3.5–3.8″. Inches do not change."],
      ["What if the size is wrong?", "Our Fit Promise: free exchange within 10 days on unused in-stock pieces. Made-to-measure pieces are remade free."],
      ["Can someone check the size for me?", "Yes. Send a photo of your Thakurji beside a ruler on WhatsApp and we confirm the size, 8 am to 9 pm."],
      ["Do you deliver abroad?", "Yes, express in 5–8 days, priced in your currency with duties paid, so nothing is due at the door."],
      ["Is anything made of leather?", "No. Nothing we make uses leather, ever."],
    ] }],
  },
  shipping: {
    title: "Shipping and delivery", eyebrow: "Help", lede: "How and when your Thakurji’s wardrobe reaches you.",
    blocks: [
      { h: "In India", list: ["2–4 days for pieces in stock", "Free shipping above ₹999", "Pay on delivery for in-stock pieces", "In-stock pieces leave our Vrindavan studio within 48 hours"] },
      { h: "Abroad", list: ["Express delivery in 5–8 days", "Priced in USD, GBP, CAD, AUD, AED or SGD", "Duties and taxes paid, nothing due at the door"] },
      { h: "Packing", p: ["Every piece is packed in cloth. There are no divine images on our packaging, ever. Pieces above ₹2,000 ship with a short video of your piece being checked and packed."] },
      { h: "Festival order-by dates", p: ["Each festival has its own order-by date for India and abroad."] },
    ],
  },
  returns: {
    title: "The Fit Promise", eyebrow: "Exchanges", lede: "If it does not fit, we make it right.",
    blocks: [
      { list: ["In-stock pieces: free exchange within 10 days if unused and in the cloth pouch. We send the new size first.", "Made-to-measure pieces: we check your photo before cutting. If it still does not fit, we remake it free.", "Abroad: exchanges ship express, duties paid by us."] },
      { h: "Vastra take-back", p: ["When you replace a poshak, you can send the old one back to us under our vastra take-back."] },
    ],
  },
  contact: {
    title: "Talk to a sevak", eyebrow: "Contact", lede: "For sizing, orders and made-to-measure pieces.",
    blocks: [
      { h: "WhatsApp", p: ["+91 90000 00000, 8 am to 9 pm. Send a photo of your Thakurji beside a ruler for a size check."] },
      { h: "Your order", p: ["Track any order from My Thakurji, or open the order link from your confirmation."] },
    ],
  },
  privacy: {
    title: "Privacy", eyebrow: "Policy", draft: true, lede: "Draft for review. Replace with the policy approved by your legal team before launch.",
    blocks: [{ list: ["Your Thakurji’s name and height are kept to show sizes that fit.", "Recently viewed pieces and your bag are stored on your device.", "WhatsApp reminders are sent only if you opt in."] }],
  },
  terms: {
    title: "Terms", eyebrow: "Policy", draft: true, lede: "Draft for review. Replace with the terms approved by your legal team before launch.",
    blocks: [{ p: ["Prices, delivery times and the Fit Promise are as shown on each product page at the time of order."] }],
  },
};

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
