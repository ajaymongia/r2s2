import Link from "next/link";
import { Mark } from "@/components/Logo";
import { Icon } from "@/components/Icon";

export function Footer() {
  return (
    <footer className="w-foot">
      <div className="w-foot-promise">
        <div><Icon name="ruler" /><b>Sized in inches</b><span>Base to head, crown excluded. No guessing at “No. 4”.</span></div>
        <div><Icon name="refresh" /><b>Fit Promise</b><span>Free exchange on unused pieces. Made-to-order pieces are remade.</span></div>
        <div><Icon name="hand" /><b>Made by hand</b><span>Every piece names its karigar, workshop and making time.</span></div>
        <div><Icon name="globe" /><b>Duties paid abroad</b><span>Priced in your currency. Express, 5–8 days.</span></div>
      </div>
      <div className="w-foot-main">
        <div className="w-foot-brand">
          <Mark size={132} plate />
          <p>Clothing for your Thakurji, made to measure in Vrindavan, Jaipur, Varanasi and Lucknow.</p>
          <Link href="/app" className="w-foot-app"><span><b>R2S2 app</b>Festival countdowns, your Thakurji’s wardrobe, shringar consults</span><Icon name="arrowRight" /></Link>
        </div>
        <div className="w-foot-col">
          <h4>Shop</h4>
          <Link href="/collections/laddu-gopal">Laddu Gopal</Link>
          <Link href="/collections/radha-krishna">Radha Krishna</Link>
          <Link href="/collections/devi">Mata Rani</Link>
          <Link href="/collections/matching">Mandir matching sets</Link>
          <Link href="/collections/jewellery">Jewellery</Link>
          <Link href="/collections/mukut">Mukut and bansuri</Link>
          <Link href="/collections/seva">Shayan and seva</Link>
          <Link href="/collections/puja">Puja and decor</Link>
          <Link href="/collections/gifting">Gifting</Link>
        </div>
        <div className="w-foot-col">
          <h4>Help</h4>
          <Link href="/size-guide">Measure your Thakurji</Link>
          <Link href="/size-guide#fit-promise">Fit Promise and exchanges</Link>
          <Link href="/festivals">Order-by dates</Link>
          <Link href="/my-thakurji#orders">Track an order</Link>
          <Link href="/info/shipping">Shipping and delivery</Link>
          <Link href="/info/faq">FAQs</Link>
          <Link href="/info/contact">Contact us</Link>
          <Link href="/our-story">Our story</Link>
        </div>
        <div className="w-foot-col">
          <h4>Our ways</h4>
          <span>Leather-free, always</span>
          <span>Natural fibres by default</span>
          <span>Silk labelled, with a non-silk option</span>
          <span>No divine images on packaging</span>
          <span>Vastra take-back for old poshak</span>
        </div>
      </div>
      <div className="w-foot-base">
        <span>© 2026 R2S2. Prototype: sample products, prices and karigars. Product images are AI-generated renders; other photographs are from Pexels, used under the Pexels licence.</span>
        <span className="w-foot-legal"><Link href="/info/privacy">Privacy</Link><Link href="/info/terms">Terms</Link><Link href="/info/returns">Returns and exchanges</Link></span>
        <span>English · <span className="deva">हिन्दी</span></span>
      </div>
    </footer>
  );
}
