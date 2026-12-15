import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";
import { Diya, Flourish, Jharokha, Mandala, Toran, ZariBand } from "@/components/Ornament";
import { Marquee } from "@/components/Marquee";
import { CountUp, Countdown } from "@/components/motion/Motion";
import { DEITIES, PRODUCTS, bySlug, type Product } from "@/lib/catalog";
import { POSTS, REVIEWS } from "@/lib/community";
import { festivalInfo, fmtDate, upcoming } from "@/lib/festivals";
import { Hero, type Slide } from "./_components/Hero";
import { ProductCard } from "./_components/ProductCard";
import { Rail } from "./_components/Rail";
import { SizeTool } from "./_components/SizeTool";
import { OptIn } from "./_components/OptIn";
import { Reels } from "./_components/Extras";

export const revalidate = 3600;

/* fixed positions so the night sky renders the same on server and client */
const STARS = Array.from({ length: 34 }, (_, i) => ({ l: (i * 29) % 100, t: (i * 47) % 100, s: 1 + (i % 3), d: (i * 0.41) % 4 }));

export default function Home() {
  const now = new Date();
  const fests = upcoming(now).slice(0, 7).map((f) => ({ f, i: festivalInfo(f, now) }));
  const basant = fests.find((x) => x.f.slug === "basant-panchami");
  const next = fests.find((x) => x.i.indiaOpen) ?? fests[0];
  const orderEnd = new Date(next.i.orderIndia.getTime() + 86_400_000 - 1000).toISOString();

  const slides: Slide[] = [
    {
      eyebrow: "Ritu · Shishir", title: "Dressed for the first frost",
      body: "Velvet poshak lined with wool felt, and a mulmul layer so velvet never touches the murti. Sized by inches, 2″ to 12″.",
      cta: { label: "Shop the winter wardrobe", href: "/collections/winter" }, alt: { label: "Razai and gadda", href: "/products/shayan-razai-gadda" },
      imgs: ["/img/lg-red-1.jpg", "/img/tx-red-satin.jpg"], tone: "kumkum", note: "In stock pieces leave our Vrindavan studio within 48 hours", caption: "Shishir Velvet Poshak, size 4, Sindoor",
    },
    {
      eyebrow: "Yugal · Radha Rani and Shyam Sundar", title: "Two outfits, cut from one bolt",
      body: "So the reds and blues truly match. Krishna-only and gaddi options for Radhavallabh homes, and made-to-measure for temple pairs.",
      cta: { label: "Shop yugal sets", href: "/collections/yugal" }, alt: { label: "Yugal mukut", href: "/products/yugal-mukut-swarna" },
      imgs: ["/img/rk-blue.jpg", "/img/rk-crowns.jpg"], tone: "indigo", note: "Made-to-order sets: photo check before we cut", caption: "Yugal Neelambari Set, 15″ pair",
    },
    {
      eyebrow: "Utsav · Basant Panchami", title: "Pitambar, woven in Kashi",
      body: "Kadhua zari on a single handloom, cut so the motif lands at the centre of the chest, not at a seam.",
      cta: { label: "Shop the Basant edit", href: "/collections/basant" }, alt: { label: "Festival calendar", href: "/festivals" },
      imgs: ["/img/lg-pitambar-1.jpg", "/img/tx-zari.jpg"], tone: "haldi",
      note: basant ? `Basant Panchami ${fmtDate(basant.i.date)}. Order by ${fmtDate(basant.i.orderIndia)} in India, ${fmtDate(basant.i.orderAbroad)} abroad` : "Festival edits are live", caption: "Pitambar Zari Poshak, size 4",
    },
  ];

  const newIn = ["shishir-velvet-poshak", "pitambar-zari-poshak", "phool-bangla-poshak", "yugal-kumkum-set", "mor-mukut-kundan", "shayan-razai-gadda", "mata-rani-banarasi-lehenga", "mahadev-shringar-kit", "saptahik-nitya-set"]
    .map((s) => bySlug(s)).filter(Boolean) as Product[];

  const promises = [
    <><b>Sized in inches</b>, not “No. 4”</>,
    <><b>Hand-stitched</b> in Vrindavan, Jaipur and Kashi</>,
    <><b>Fit Promise</b>: free exchange if it doesn’t fit</>,
    <><b>Dispatch video</b> on WhatsApp</>,
    <><b>Duties paid</b> to 40 countries</>,
    <><b>UPI, EMI</b> or pay on delivery</>,
  ].map((x, k) => <span key={k} className="ribbon-item">{x}<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden className="ribbon-lotus"><path d="M12 3c2.5 3 2.5 8 0 12-2.5-4-2.5-9 0-12Zm0 12c-4-1-7-4-7.5-8 3 1 5.5 4 7.5 8Zm0 0c4-1 7-4 7.5-8-3 1-5.5 4-7.5 8ZM6 17h12" fill="currentColor" /></svg></span>);

  const reviews = [...REVIEWS, ...REVIEWS.slice(0, 3)];

  return (
    <>
      <Hero slides={slides} />

      <div className="ribbon"><Marquee items={promises} dur="46s" gap="34px" /></div>

      <section className="sec sec-deity">
        <Mandala className="sec-mandala" />
        <header className="sec-head center" data-reveal>
          <Flourish />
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
              <span className="deity-n">{PRODUCTS.filter((p) => p.deities.includes(d.id)).length} pieces <Icon name="arrowRight" size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="finder" data-reveal>
        <div className="finder-media">
          <Image src="/img/lg-teal.jpg" alt="A seated Laddu Gopal, measured from base to head" fill sizes="(max-width: 900px) 100vw, 40vw" />
          <div className="finder-measure" aria-hidden>
            <span className="fm-top">Top of head</span>
            <span className="fm-line" />
            <span className="fm-base">Base</span>
            <span className="fm-crown">Crown not counted</span>
          </div>
        </div>
        <div className="finder-tool">
          <p className="eyebrow">Measure your Thakurji</p>
          <h2>Sized by height, in inches. Not by “No. 4”.</h2>
          <p className="lede">One popular seller’s No. 4 is 3.4″; another’s is 3.5–3.8″. One in seven bad ratings in this category is about fit. So we measure base to head, crown excluded, and promise a free exchange if we are wrong.</p>
          <SizeTool variant="band" />
        </div>
      </section>

      <section className="sec">
        <header className="sec-head split" data-reveal>
          <div><p className="eyebrow">New this season</p><h2>The winter wardrobe and early spring</h2></div>
          <Link href="/collections/all" className="link-arrow">See all {PRODUCTS.length} pieces <Icon name="arrowRight" size={18} /></Link>
        </header>
        <Rail label="New this season" stagger>
          {newIn.map((p, k) => <div role="listitem" className="rail-item" key={p.slug}><ProductCard p={p} priority={k < 4} /></div>)}
        </Rail>
      </section>

      <section className="utsav">
        <span className="utsav-stars" aria-hidden>{STARS.map((s, k) => <i key={k} style={{ left: `${s.l}%`, top: `${s.t}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />)}</span>
        <Mandala className="utsav-mandala" />
        <div className="utsav-in">
          <div className="utsav-lead" data-reveal>
            <Diya size={64} className="utsav-diya" />
            <p className="eyebrow">The next utsav</p>
            <h2><span className="foil">{next.f.name}</span> is in {next.i.daysLeft} days</h2>
            <p className="utsav-p">{next.f.blurb} Order before the clock runs out for delivery in India by {fmtDate(next.i.date, { day: "numeric", month: "long" })}.</p>
            <div className="utsav-clock"><Countdown to={orderEnd} /></div>
            <div className="utsav-cta">
              <Link href={`/collections/${next.f.collection}`} className="btn btn-light btn-shine">Shop the {next.f.name} edit <Icon name="arrowRight" size={18} /></Link>
              <Link href="/festivals" className="btn btn-ghost-light">All order-by dates</Link>
            </div>
          </div>
          <div className="utsav-row" data-stagger>
            {fests.slice(0, 6).map(({ f, i }, k) => (
              <Link key={f.slug} href={`/collections/${f.collection}`} className={"ufest" + (f.slug === next.f.slug ? " next" : "")} style={{ ["--fc" as string]: f.colour }}>
                <span className="ufest-img"><Image src={f.img} alt="" fill sizes="220px" /></span>
                <span className="ufest-date"><b>{i.date.getDate()}</b>{i.date.toLocaleDateString("en-IN", { month: "short" })}</span>
                <span className="ufest-body">
                  <span className="ufest-in">{k === 0 && i.daysLeft === 0 ? "Today" : `In ${i.daysLeft} days`}</span>
                  <b>{f.name}</b>
                  <span className="deva">{f.hindi}</span>
                  <span className={"ufest-by" + (i.indiaOpen ? "" : " late")}>{i.indiaOpen ? <>Order by {fmtDate(i.orderIndia)}</> : <>Express only</>}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="yugal">
        <div className="yugal-img" data-reveal="doors">
          <div className="yugal-par" data-parallax="0.1"><Image src="/img/rk-red.jpg" alt="Radha Krishna in matching kumkum silk" fill sizes="(max-width: 900px) 100vw, 60vw" /></div>
          <span className="yugal-frame" aria-hidden />
          <span className="yugal-seal"><Mark size={34} color="#E9C46A" bg="#5C0F1E" /><em>The signature</em></span>
        </div>
        <div className="yugal-copy" data-reveal="right">
          <ZariBand id="yugal-zari" className="yugal-zari" tone="var(--gold)" />
          <p className="eyebrow">Radha Rani · Shyam Sundar</p>
          <h2>Yugal Kumkum Set</h2>
          <p className="deva yugal-hindi">राधा रानी · श्याम सुन्दर</p>
          <p>Shyam Sundar’s jama, dhoti, patka and pagdi. Radha Rani’s lehenga, choli and odhni. Cut from one bolt of silk by one tailor, so they look like they belong together, because they do.</p>
          <ul className="ticks">
            <li><Icon name="check" size={16} stroke={2} /> Standing pairs from 6″ to 24″</li>
            <li><Icon name="check" size={16} stroke={2} /> Krishna-only with a matching gaddi cloth, for Radhavallabh homes</li>
            <li><Icon name="check" size={16} stroke={2} /> Shot on a 12″ reference pair, in the colour that ships</li>
          </ul>
          <div className="yugal-buy">
            <Link href="/products/yugal-kumkum-set" className="btn btn-kumkum btn-shine">See the set <Icon name="arrowRight" size={18} /></Link>
            <span><b>₹4,800</b> or ₹1,600/mo</span>
          </div>
        </div>
      </section>

      <section className="sec">
        <header className="sec-head center" data-reveal><Flourish /><p className="eyebrow">The wardrobe</p><h2>Everything Thakurji wears, and sleeps in</h2></header>
        <div className="cat-grid" data-stagger>
          {[
            { href: "/collections/poshak", img: "/img/lg-pitambar-3.jpg", t: "Poshak", e: "Daily, seasonal, festival", big: true },
            { href: "/collections/mukut", img: "/img/kr-peacock.jpg", t: "Mukut", e: "Mor mukut, pagdi, crowns" },
            { href: "/collections/shringar", img: "/img/jw-necklace.jpg", t: "Shringar", e: "Haar, mala, bansuri" },
            { href: "/collections/shayan", img: "/img/tx-silk-purple.jpg", t: "Shayan", e: "Razai, gadda, night suits" },
            { href: "/collections/seva", img: "/img/rk-swing.jpg", t: "Seva", e: "Jhula, singhasan, vastra box" },
          ].map((c) => (
            <Link key={c.href} href={c.href} className={"cat" + (c.big ? " cat-big" : "")}>
              <Image src={c.img} alt="" fill sizes={c.big ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 50vw, 25vw"} />
              <span className="cat-in"><b>{c.t}</b><em>{c.e}</em><span className="cat-go">Explore <Icon name="arrowRight" size={16} /></span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec">
        <header className="sec-head split" data-reveal>
          <div><p className="eyebrow">Aaj ka shringar</p><h2>Shop the look, from homes like yours</h2></div>
          <Link href="/app/darshan" className="link-arrow">Share yours in the app <Icon name="arrowRight" size={18} /></Link>
        </header>
        <div data-reveal><Reels posts={POSTS} /></div>
      </section>

      <section className="karigar">
        <ZariBand id="karigar-zari" className="karigar-zari" tone="rgba(233,196,106,.55)" />
        <div className="karigar-in">
          <div className="karigar-imgs" data-reveal="left">
            <div className="ki-a"><div className="ki-par" data-parallax="0.06"><Image src="/img/cr-karigar.jpg" alt="A karigar at an embroidery frame" fill sizes="(max-width: 900px) 100vw, 40vw" /></div></div>
            <div className="ki-b" data-parallax="-0.08"><Image src="/img/cr-hands.jpg" alt="Hands embroidering zari" fill sizes="(max-width: 900px) 50vw, 20vw" /></div>
            <span className="ki-tag"><Icon name="hand" size={16} /> 9 days of zardozi</span>
          </div>
          <div className="karigar-copy" data-reveal="right">
            <Mark size={40} color="var(--gold-soft)" bg="var(--indigo)" />
            <p className="eyebrow">Made by hand, and signed</p>
            <h2>Every piece names the hands that made it</h2>
            <p>A karigar card travels with each poshak: the workshop, the craft, the town and how many days it took. Zari, stones and plating are disclosed piece by piece, so you always know what you are offering.</p>
            <div className="stats">
              <div><b><CountUp to={9} /></b><span>workshops in Vrindavan, Jaipur, Varanasi, Lucknow and Kolkata</span></div>
              <div><b><CountUp to={25} prefix="6–" /></b><span>days of hand-work per piece</span></div>
              <div><b><CountUp to={12400} suffix="+" /></b><span>homes dressed so far, in 31 countries</span></div>
            </div>
            <blockquote>“When I know whose Thakurji it is for, I finish the hem differently.”<cite>Rukmini Devi, Shyama Kunj, Vrindavan</cite></blockquote>
          </div>
        </div>
      </section>

      <section className="voices">
        <header className="sec-head center" data-reveal><Flourish /><p className="eyebrow">4.8 from 2,140 reviews</p><h2>What homes say after the first darshan</h2></header>
        <Marquee dur="70s" gap="18px" items={reviews.map((r, k) => (
          <figure key={k} className="voice">
            <span className="voice-stars" aria-label={`${r.rating} stars`}>{"★".repeat(r.rating)}<i>{"★".repeat(5 - r.rating)}</i></span>
            <b>{r.title}</b>
            <blockquote>{r.body}</blockquote>
            <figcaption>{r.photo && <span className="voice-img"><Image src={r.photo} alt="" fill sizes="40px" /></span>}<span><b>{r.name}</b>{r.place} · size {r.size}{r.verified ? " · verified" : ""}</span></figcaption>
          </figure>
        ))} />
      </section>

      <section className="sec duo" data-stagger>
        <div className="duo-card abroad">
          <Icon name="globe" size={28} />
          <h3>Dressing Thakurji far from home</h3>
          <p>Prices in USD, GBP, CAD, AUD, AED and SGD, with duties paid, so nothing is due at the door. Express delivery in 5–8 days and per-country order-by dates for every festival.</p>
          <div className="curr">{["$ USD", "£ GBP", "C$ CAD", "A$ AUD", "AED", "S$ SGD"].map((c) => <span key={c}>{c}</span>)}</div>
        </div>
        <div className="duo-card gift">
          <Image src="/img/mg-1.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
          <div>
            <Icon name="gift" size={28} />
            <h3>Send to family in India</h3>
            <p>Order from anywhere, deliver to Ma’s mandir in Indore. Wrapped in cloth, a handwritten card, no prices inside.</p>
            <Link href="/collections/gifting" className="btn btn-light">Gifting <Icon name="arrowRight" size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="remind" data-reveal="zoom">
        <Toran id="remind-toran" className="remind-toran" />
        <Diya size={54} className="remind-diya" />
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
