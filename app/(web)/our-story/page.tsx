import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { StoryRail } from "./StoryRail";

export const metadata: Metadata = { title: "Our story · R2S2", description: "Why R2S2 sizes Thakurji clothing in inches, who makes it, and the rules we keep." };

/* Built only from what the brand already says elsewhere on the site: no invented dates, founders or milestones. */
const CHAPTERS = [
  { id: "idea", n: "01", k: "The idea", t: "Clothing for your Thakurji, made to measure", img: "/img/p/kambal-oon-poshak.jpg",
    p: ["R2S2 makes poshak, mukut and shringar for the Thakurji in your home: Laddu Gopal, Radha Krishna, Shri Krishna, Mata Rani, Ganesh ji, Hanuman ji and Mahadev.",
        "We size every piece in inches, base to head with the crown left out, because the old numbered sizes do not agree. One popular seller’s No. 4 is 3.4″; another’s is 3.5–3.8″."] },
  { id: "cloth", n: "02", k: "The cloth", t: "Silk, zari and velvet, chosen for the murti", img: "/img/tx-zari.jpg",
    p: ["Pitambar is woven with kadhua zari on a single handloom in Kashi, and cut so the motif lands at the centre of the chest, not at a seam.",
        "Winter poshak is velvet lined with wool felt, with a mulmul layer so velvet never touches the murti. Yugal sets are cut from one bolt, so the reds and blues truly match."] },
  { id: "hands", n: "03", k: "The hands", t: "Every piece names the hands that made it", img: "/img/cr-yellow.jpg",
    p: ["Our karigars work in Vrindavan, Jaipur, Varanasi and Lucknow. A karigar card travels with each poshak: the workshop, the craft, the town and how many days it took.",
        "Zari, stones and plating are disclosed piece by piece, so you always know what you are offering."],
    q: { t: "When I know whose Thakurji it is for, I finish the hem differently.", by: "Rukmini Devi, Shyama Kunj, Vrindavan" } },
  { id: "ways", n: "04", k: "Our ways", t: "The rules we keep", img: "/img/tx-chikan.jpg",
    list: ["Leather-free, always", "Natural fibres by default", "Silk labelled, with a non-silk option", "No divine images on packaging", "Vastra take-back for old poshak"] },
  { id: "promise", n: "05", k: "The promise", t: "If it does not fit, we make it right", img: "/img/p/yugal-rajsi-tissue-set.jpg",
    p: ["In-stock pieces can be exchanged free within 10 days if unused. Made-to-measure pieces get a photo check on WhatsApp before we cut, and if they still do not fit, we remake them free.",
        "Abroad, exchanges ship express with duties paid by us."] },
];

export default function OurStory() {
  return (
    <>
      <section className="os-hero">
        <p className="eyebrow">Our story · <span className="deva">राधा राधा श्याम श्याम</span></p>
        <h1>Devotion, expressed through craft</h1>
        <p className="os-lede">How we make clothing for the Thakurji in your home, and why we measure it in inches.</p>
        <div className="os-hero-img" data-reveal><Image src="/img/p/yugal-makhmal-set.jpg" alt="Radha Krishna dressed in matching kumkum silk" fill sizes="100vw" priority /></div>
      </section>

      <div className="os">
        <StoryRail chapters={CHAPTERS.map((c) => ({ id: c.id, n: c.n, k: c.k }))} />
        <div className="os-body">
          {CHAPTERS.map((c, k) => (
            <section key={c.id} id={c.id} className={"os-ch" + (k % 2 ? " flip" : "")} data-chapter>
              <div className="os-img" data-reveal><Image src={c.img} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" /></div>
              <div className="os-copy" data-reveal>
                <p className="eyebrow">{c.n} · {c.k}</p>
                <h2>{c.t}</h2>
                {c.p?.map((x) => <p key={x}>{x}</p>)}
                {c.list && <ul className="os-list">{c.list.map((x) => <li key={x}><Icon name="check" size={16} stroke={2} />{x}</li>)}</ul>}
                {c.q && <blockquote>“{c.q.t}”<cite>{c.q.by}</cite></blockquote>}
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="os-end" data-reveal>
        <h2>Begin with your Thakurji’s height</h2>
        <div className="os-end-cta">
          <Link href="/size-guide" className="btn btn-kumkum" data-magnetic>Measure your Thakurji <Icon name="arrowRight" size={18} /></Link>
          <Link href="/collections/all" className="btn btn-line" data-magnetic>Explore collections</Link>
        </div>
      </section>
    </>
  );
}
