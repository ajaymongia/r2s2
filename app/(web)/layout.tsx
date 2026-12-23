import "./web.css";
import "./web-pages.css";
import "./web-home.css";
import "./web-ds.css";
import "./web-live.css";
import "./web-premium.css";
import "./web-header.css";
import "./web-account.css";
import "./web-brand.css";
import { Header, type FestivalTeaser } from "./_components/Header";
import { Footer } from "./_components/Footer";
import { BagDrawer, Toast } from "./_components/BagDrawer";
import { SevaPopup } from "./_components/Extras";
import { upcoming, festivalInfo, fmtDate } from "@/lib/festivals";

export const revalidate = 3600;

export default function WebLayout({ children }: { children: React.ReactNode }) {
  const now = new Date();
  const fest: FestivalTeaser[] = upcoming(now).filter((f) => !f.quiet).slice(0, 6).map((f) => {
    const i = festivalInfo(f, now);
    return { slug: f.slug, name: f.name, dateLabel: fmtDate(i.date), daysLeft: i.daysLeft, orderBy: fmtDate(i.orderIndia), open: i.indiaOpen, img: f.img, collection: f.collection };
  });
  return (
    <div className="w">
      <Header festivals={fest} />
      <main>{children}</main>
      <Footer />
      <BagDrawer />
      <Toast />
      <SevaPopup />
    </div>
  );
}
