"use client";
import Link from "next/link";
import { Arch } from "@/components/Ornament";
import { useT } from "./ui";

/** Home hero from the brand book (page 54): sandal ground, one jharokha, one poshak, one maroon button. It never slides. */
export function AppBanners() {
  const t = useT();
  return (
    <section className="ah">
      <div className="ah-copy">
        <h1>{t("Every poshak begins with devotion", "हर पोशाक भक्ति से शुरू होती है")}</h1>
        <p>{t("Sized to your Thakurji, 2″ to 24″", "आपके ठाकुर जी के नाप में, 2″ से 24″")}</p>
        <Link href="/app/shop?c=poshak" className="m-btn primary">{t("Shop poshak", "पोशाक देखें")}</Link>
      </div>
      <Arch src="/img/lg/dukul-thakur-ji-front.webp" alt="Laddu Gopal ji in the Gota Phool poshak" className="ah-arch" sizes="180px" priority />
    </section>
  );
}
