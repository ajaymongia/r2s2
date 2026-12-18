import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Instrument_Sans, Bodoni_Moda, Tiro_Devanagari_Hindi, Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import { StoreProvider } from "@/components/Store";
import { MotionRoot } from "@/components/motion/Motion";
import Script from "next/script";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-instrument", display: "swap" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-bodoni", display: "swap" });
/* Brand sans: Bricolage Grotesque for headings, Hanken Grotesk for text */
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-bricolage", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-hanken", display: "swap" });
const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari", "latin"], weight: "400", style: ["normal", "italic"], variable: "--font-tiro", display: "swap" });

export const metadata: Metadata = {
  title: { default: "R2S2 · Clothing for your Thakurji", template: "%s · R2S2" },
  description: "Poshak and temple ittar for Laddu Gopal, Radha Krishna, Mata Rani and more. Poshak sized by idol height and made by hand in Vrindavan, Jaipur and Varanasi; ittar distilled in Kannauj.",
};

export const viewport: Viewport = { themeColor: "#F5F6F7", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${instrument.variable} ${bodoni.variable} ${tiro.variable} ${bricolage.variable} ${hanken.variable}`}>
      <body>
        <Script id="r2s2-motion-flags" strategy="beforeInteractive">{`(function(d){d.dataset.font='2';d.dataset.hdr='b';d.classList.add('rv');try{if(sessionStorage.getItem('r2s2.doors')||matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('doors-seen');if(sessionStorage.getItem('r2s2.loader')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('ld-skip')}catch(e){}})(document.documentElement)`}</Script>
        <StoreProvider>{children}<MotionRoot /></StoreProvider>
      </body>
    </html>
  );
}
