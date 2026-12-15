import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";
import { Jharokha, Mandala } from "@/components/Ornament";
import { CountUp } from "@/components/motion/Motion";
import { DEITIES, PRODUCTS, bySlug, type Product } from "@/lib/catalog";
import { REVIEWS } from "@/lib/community";
import { festivalInfo, fmtDate, upcoming } from "@/lib/festivals";
import { Hero, type Slide } from "./_components/Hero";
import { OptIn } from "./_components/OptIn";
import { HomeEdit, PoshakEdit, ShringarExplorer, WinterBand } from "./_components/Live";
import { RecentlyViewed } from "./_components/Shop";

export const revalidate = 3600;

export default function Home() {
  const now = new Date();
  const fests = upcoming(now).slice(0, 7).map((f) => ({ f, i: festivalInfo(f, now) }));
  const basant = fests.find((x) => x.f.slug === "basant-panchami");
  const next = fests.find((x) => x.i.indiaOpen) ?? fests[0];

  const slides: Slide[] = [
    {
      eyebrow: "Winter · The woollen and velvet wardrobe", title: "Dressed for the first frost",
      body: "Hand-knitted wool, emerald velvet and razai sets for the cold months, with a mulmul layer so velvet never touches the murti. Sized by inches, 2″ to 12″.",
      cta: { label: "Shop the winter wardrobe", href: "/collections/winter" }, alt: { label: "Razai sets", href: "/products/shishir-razai-set" },
      imgs: ["/img/p/kambal-oon-poshak.jpg", "/img/p/makhmal-moti-poshak.jpg"], pos: "50% 40%", tone: "kumkum", note: "In stock pieces leave our Vrindavan studio within 48 hours", caption: "Kambal Oon Poshak, size 4, Haldi",
    },
    {
      eyebrow: "Radha Rani and Shyam Sundar", title: "Two outfits, cut from one bolt",
      body: "So the pair truly matches. Velvet, tissue, wool and summer cotton for standing pairs from 6″ to 24″, and mandir matching sets for every Thakurji at home.",
      cta: { label: "Shop Radha Krishna", href: "/collections/radha-krishna" }, alt: { label: "Mandir matching sets", href: "/collections/matching" },
      imgs: ["/img/p/yugal-rajsi-tissue-set.jpg", "/img/p/mandir-ek-rang-set.jpg"], pos: "50% 30%", tone: "indigo", note: "Made-to-order sets: size check on WhatsApp before we cut", caption: "Yugal Rajsi Tissue Set, 12″ pair",
    },
    {
      eyebrow: "Basant Panchami · The festival edit", title: "Marigold, cut into flowers",
      body: "Gota-patti flowers cut and stitched by hand in Jaipur, on marigold silk with a pink border.",
      cta: { label: "Shop the Basant edit", href: "/collections/basant" }, alt: { label: "Festival calendar", href: "/festivals" },
      imgs: ["/img/p/gota-phool-poshak.jpg", "/img/p/pagdi-kalangi-set.jpg"], pos: "50% 35%", tone: "haldi",
      note: basant ? `Basant Panchami ${fmtDate(basant.i.date)}. Order by ${fmtDate(basant.i.orderIndia)} in India, ${fmtDate(basant.i.orderAbroad)} abroad` : "Festival edits are live", caption: "Gota Phool Poshak, size 4",
    },
  ];



  return (
    <>
      <Hero slides={slides} />

      <section className="bi" id="intro" data-reveal>
        <h2>Poshak for your Thakurji</h2>
        <p className="bi-sub">Made to measure · <span className="deva">राधा राधा श्याम श्याम</span></p>
        <div className="bi-body">
          <p>R2S2 dresses the Thakurji in your home: poshak, mukut and shringar for Laddu Gopal, Radha Krishna, Mata Rani and every murti you serve.</p>
          <p>Every piece is measured in inches, from 2″ to 24″, and cut from Banarasi silk, velvet, wool and zari.</p>
          <p>Each one is finished by hand in Vrindavan, Jaipur, Varanasi or Lucknow, and travels with a card naming the karigar who made it.</p>
        </div>
        <Link href="/our-story" className="bi-link">Read our story <Icon name="arrowRight" size={16} /></Link>
      </section>

      <section className="sec sec-deity">
        <Mandala className="chakra chakra-tr" />
        <header className="sec-head center" data-reveal>
          
          <p className="eyebrow">Shop by Thakurji</p>
          <h2>Whom do you dress?</h2>
        </header>
        <div className="deity-row" data-stagger>
          {DEITIES.map((d) => (
            <Link key={d.id} href={`/collections/${d.id}`} className="deity">
              <span className="deity-frame">
                <span className="deity-halo" aria-hidden />
                <span className="deity-arch"><Image src={d.img} alt="" fill sizes="(max-width: 700px) 40vw, 160px" /></span>
                <Jharokha className="deity-jh" />
              </span>
              <b>{d.name}</b>
              <span className="deva">{d.hindi}</span>
              <span className="deity-n">{((n) => n + (n === 1 ? " piece" : " pieces"))(PRODUCTS.filter((p) => p.deities.includes(d.id)).length)} <Icon name="arrowRight" size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec pe">
        <header className="sec-head split" data-reveal>
          <div><p className="eyebrow">Just arrived</p><h2>New in and bestsellers</h2></div>
          <Link href="/collections/new-in" className="link-arrow">See all <Icon name="arrowRight" size={18} /></Link>
        </header>
        <HomeEdit edit="new-in" tabs={["all", "new", "best"]} />
      </section>

      <section className="sec pe">
        <header className="sec-head split" data-reveal>
          <div><p className="eyebrow">लड्डू गोपाल जी</p><h2>Laddu Gopal ji collection</h2></div>
          <Link href="/collections/laddu-gopal" className="link-arrow">All {PRODUCTS.filter((p) => p.deities.includes("laddu-gopal")).length} pieces <Icon name="arrowRight" size={18} /></Link>
        </header>
        <HomeEdit edit="laddu-gopal" tabs={["all", "designer", "luxe", "woollen", "velvet", "summer", "shringar", "seva"]} />
      </section>

      <WinterBand />


      <section className="sec pe">
        <header className="sec-head split" data-reveal>
          <div><p className="eyebrow">Poshak</p><h2>Poshak for every Thakurji</h2></div>
          <Link href="/collections/all" className="link-arrow">See all {PRODUCTS.length} pieces <Icon name="arrowRight" size={18} /></Link>
        </header>
        <PoshakEdit />
      </section>

      <section className="sec sx-sec">
        <header className="sec-head split" data-reveal>
          <div><p className="eyebrow">Jewellery, mukut and bansuri</p><h2>Festive special shringar</h2></div>
          <Link href="/collections/festive-shringar" className="link-arrow">All festive shringar <Icon name="arrowRight" size={18} /></Link>
        </header>
        <div data-reveal><ShringarExplorer /></div>
      </section>

      <RecentlyViewed />

      <section className="uc">
        <Mandala className="chakra chakra-bl" />
        <div className="uc-lead" data-reveal>
          <p className="eyebrow">The festival calendar</p>
          <h2>{next.f.name}, in {next.i.daysLeft} days</h2>
          <p className="uc-p">{next.f.blurb}</p>
          <p className="uc-by">Order by <b>{fmtDate(next.i.orderIndia, { weekday: "short", day: "numeric", month: "long" })}</b> for delivery in India in time for {fmtDate(next.i.date, { day: "numeric", month: "long" })}.</p>
          <div className="uc-cta">
            <Link href={`/collections/${next.f.collection}`} className="btn btn-kumkum">Shop the {next.f.name} edit</Link>
            <Link href="/festivals" className="link-u">All order-by dates <Icon name="arrowRight" size={16} /></Link>
          </div>
        </div>
        <ol className="uc-list" data-stagger>
          {fests.slice(0, 6).map(({ f, i }) => (
            <li key={f.slug} className={f.slug === next.f.slug ? "next" : ""}>
              <Link href={`/collections/${f.collection}`}>
                <span className="uc-date"><b>{i.date.getDate()}</b>{i.date.toLocaleDateString("en-IN", { month: "short" })}</span>
                <span className="uc-img"><Image src={f.img} alt="" fill sizes="72px" /></span>
                <span className="uc-name"><b>{f.name}</b><span className="deva">{f.hindi}</span></span>
                <span className={"uc-order" + (i.indiaOpen ? "" : " late")}>{i.indiaOpen ? <>Order by {fmtDate(i.orderIndia)}</> : <>Express only</>}</span>
                <Icon name="arrowRight" size={18} />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="karigar" id="story">
        <div className="karigar-in">
          <div className="karigar-imgs" data-reveal="left">
            <div className="ki-a"><div className="ki-par" data-parallax="0.06"><Image src="/img/cr-yellow.jpg" alt="Hands embroidering yellow silk on a hoop" fill sizes="(max-width: 900px) 100vw, 40vw" /></div></div>
            <div className="ki-b" data-parallax="-0.08"><Image src="/img/cr-panel.jpg" alt="Thread work in progress on an embroidery hoop" fill sizes="(max-width: 900px) 50vw, 20vw" /></div>
            <span className="ki-tag"><Icon name="hand" size={16} /> 9 days of zardozi</span>
          </div>
          <div className="karigar-copy" data-reveal="right">
            <Mark size={64} />
            <p className="eyebrow">Made by hand, and signed</p>
            <h2>Every piece names the hands that made it</h2>
            <p>A karigar card travels with each poshak: the workshop, the craft, the town and how many days it took. Zari, stones and plating are disclosed piece by piece, so you always know what you are offering.</p>
            <div className="stats">
              <div><b><CountUp to={25} prefix="6–" /></b><span>days of hand-work per piece</span></div>
              <div><b>2″–12″</b><span>sized by inches, base to head, crown excluded</span></div>
              <div><b>Free</b><span>exchange under the Fit Promise if it doesn’t fit</span></div>
            </div>
            <blockquote>“When I know whose Thakurji it is for, I finish the hem differently.”<cite>Rukmini Devi, Shyama Kunj, Vrindavan</cite></blockquote>
          </div>
        </div>
      </section>

      <section className="sec pv">
        <header className="sec-head split" data-reveal>
          <div><p className="eyebrow">Reviews</p><h2>What homes say after the first darshan</h2></div>
          <Link href="/products/rajkumar-zardozi-poshak#reviews" className="link-u">Read more reviews <Icon name="arrowRight" size={16} /></Link>
        </header>
        <div className="pv-grid" data-stagger>
          {REVIEWS.slice(0, 3).map((r, k) => (
            <figure key={k} className="pv-q">
              <span className="pv-stars" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}<i>{"★".repeat(5 - r.rating)}</i></span>
              <blockquote>“{r.body}”</blockquote>
              <figcaption><b>{r.name}</b>{r.place} · size {r.size}{r.verified ? " · verified order" : ""}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="sec duo" data-stagger>
        <div className="duo-card abroad">
          <Icon name="globe" size={28} />
          <h3>Dressing Thakurji far from home</h3>
          <p>Prices in USD, GBP, CAD, AUD, AED and SGD, with duties paid, so nothing is due at the door. Express delivery in 5–8 days and per-country order-by dates for every festival.</p>
          <p className="duo-cur">USD · GBP · CAD · AUD · AED · SGD</p>
        </div>
        <div className="duo-card gift">
          <span className="duo-par" data-parallax="0.08"><Image src="/img/mg-1.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" /></span>
          <div>
            <Icon name="gift" size={28} />
            <h3>Send to family in India</h3>
            <p>Order from anywhere, deliver to Ma’s mandir in Indore. Wrapped in cloth, a handwritten card, no prices inside.</p>
            <Link href="/collections/gifting" className="btn btn-light">Gifting <Icon name="arrowRight" size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="remind" data-reveal="zoom">
        <Mandala className="chakra chakra-remind" />
        <div>
          <p className="eyebrow">Festival reminders</p>
          <h2>A message on WhatsApp before every order-by date</h2>
          <p>One or two messages per festival. Never sales messages dressed as reminders.</p>
        </div>
        <OptIn />
      </section>
    </>
  );
}
