import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SIZE_TABLES } from "@/lib/catalog";
import { Icon } from "@/components/Icon";
import { SizeTool } from "../_components/SizeTool";

export const metadata: Metadata = { title: "Measure your Thakurji", description: "Find the right poshak size by idol height, base to head, crown excluded." };

export default function SizeGuide() {
  return (
    <>
      <section className="sg-hero">
        <div className="sg-hero-copy">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Measure your Thakurji</span></nav>
          <p className="eyebrow">Size guide · साइज़ गाइड</p>
          <h1>Measure once. Every poshak fits after that.</h1>
          <p className="lede">Shops sell Laddu Gopal ji poshak as “No. 0” to “No. 14”, but their numbers disagree: one popular seller’s No. 4 fits a 3.4″ idol, another’s fits 3.5–3.8″. So R2S2 sizes everything by your Thakurji’s height in inches, and keeps the market number only as a cross-reference.</p>
        </div>
        <ol className="sg-steps">
          <li><span>1</span><b>Measure base to head</b>From where the idol sits on its base to the top of the head.</li>
          <li><span>2</span><b>Leave out the crown</b>Mukut, pagdi and peacock feather do not count.</li>
          <li><span>3</span><b>Note it in inches</b>Or cm, we convert. Between sizes? Pick the larger for winter layers.</li>
        </ol>
      </section>

      <section className="sg-tool">
        <div className="sg-tool-img">
          <Image src="/img/lg/shwetambara-thakur-ji-front.webp" alt="" fill sizes="(max-width: 900px) 100vw, 35vw" />
          <span className="sg-tool-cap">Not sure? Send a photo with a ruler on WhatsApp and a stylist confirms the size in about 15 minutes.</span>
        </div>
        <div className="sg-tool-body">
          <SizeTool variant="page" />
        </div>
      </section>

      <section className="sec sg-tables">
        <header className="sec-head"><p className="eyebrow">Size tables</p><h2>By form, in inches</h2></header>
        <div className="sg-grid">
          {(Object.keys(SIZE_TABLES) as (keyof typeof SIZE_TABLES)[]).map((k) => {
            const t = SIZE_TABLES[k];
            return (
              <div key={k} className="sg-table">
                <h3>{t.title}</h3>
                <p>{t.measure}.</p>
                <table>
                  <thead><tr><th>R2S2 size</th><th>Idol height</th>{k === "seated" && <th>Market label</th>}<th>{t.extraLabel}</th></tr></thead>
                  <tbody>
                    {t.rows.map((r) => (
                      <tr key={r.size}><td><b>{k === "mukut" ? `${r.size} cm` : `${r.size}″`}</b></td><td>{r.min}–{r.max}″</td>{k === "seated" && <td>{r.market}</td>}<td>{r.extra}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
        <p className="sg-note">Market labels vary between sellers and are shown only to help you compare. Radhavallabh homes that serve a gaddi in place of a Radha murti: choose a Krishna-only set and tell us the gaddi width at checkout.</p>
      </section>

      <section className="sec" id="fit-promise">
        <div className="promise">
          <Icon name="refresh" size={32} />
          <div>
            <p className="eyebrow">The Fit Promise</p>
            <h2>If it does not fit, we make it right</h2>
          </div>
          <ul>
            <li><b>In-stock pieces</b>Free exchange within 10 days if unused and in the cloth pouch. We send the new size first.</li>
            <li><b>Made-to-measure pieces</b>We check your photo before cutting. If it still does not fit, we remake it free.</li>
            <li><b>Abroad</b>Exchanges ship express, duties paid by us.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
