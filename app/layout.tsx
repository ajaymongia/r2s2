import type { Metadata, Viewport } from "next";
import { Prata, Mukta, Tiro_Devanagari_Hindi } from "next/font/google";
import { StoreProvider } from "@/components/Store";
import { MotionRoot } from "@/components/motion/Motion";
import Script from "next/script";
import "./globals.css";

/* Brand book v2: Prata for English headings, Mukta for text, buttons and prices, Tiro Devanagari for Hindi headings */
const prata = Prata({ subsets: ["latin"], weight: "400", variable: "--font-prata", display: "swap" });
const mukta = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "500", "600"], variable: "--font-mukta", display: "swap" });
const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--font-tiro", display: "swap", preload: false });

export const metadata: Metadata = {
  title: { default: "R2S2 · Clothing for your Thakurji", template: "%s · R2S2" },
  description: "R2S2 is an Indian house of poshak and temple ittar for the deities worshipped at home. Every piece is finished with gota, zari and beadwork, and sized in inches to the height of your Thakurji.",
};

export const viewport: Viewport = { themeColor: "#7A1C2E", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${prata.variable} ${mukta.variable} ${tiro.variable}`}>
      <body>
        <Script id="r2s2-motion-flags" strategy="beforeInteractive">{`(function(d){d.dataset.hdr='b';d.classList.add('rv');try{if(sessionStorage.getItem('r2s2.doors')||matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('doors-seen');if(sessionStorage.getItem('r2s2.loader')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('ld-skip')}catch(e){}})(document.documentElement)`}</Script>
        <StoreProvider>{children}<MotionRoot /></StoreProvider>
      </body>
    </html>
  );
}
