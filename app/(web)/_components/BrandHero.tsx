import Link from "next/link";
import { Arch } from "@/components/Ornament";
import { Icon } from "@/components/Icon";

/** Home hero from the brand book (page 54): sandal ground, one jharokha, one poshak, one maroon button. No slider. */
export function BrandHero() {
  return (
    <section className="bhero">
      <div className="bhero-in">
        <div className="bhero-copy">
          <h1>Every poshak begins with devotion</h1>
          <p>Sized to your Thakurji, 2″ to 24″. Stitched by hand in Vrindavan and Jaipur.</p>
          <div className="bhero-act">
            <Link href="/collections/poshak" className="btn btn-kumkum">Shop poshak</Link>
            <Link href="/size-guide" className="link-u">Find my size <Icon name="arrowRight" size={16} /></Link>
          </div>
        </div>
        <Arch src="/img/lg/dukul-thakur-ji-front.webp" alt="Laddu Gopal ji in the Gota Phool poshak" className="bhero-arch" priority />
      </div>
    </section>
  );
}
