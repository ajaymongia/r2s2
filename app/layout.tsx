import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Instrument_Sans, Bodoni_Moda, Tiro_Devanagari_Hindi } from "next/font/google";
import { StoreProvider } from "@/components/Store";
import { MotionRoot } from "@/components/motion/Motion";
import Script from "next/script";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-instrument", display: "swap" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-bodoni", display: "swap" });
const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari", "latin"], weight: "400", style: ["normal", "italic"], variable: "--font-tiro", display: "swap" });

export const metadata: Metadata = {
  title: { default: "R2S2 · Clothing for your Thakurji", template: "%s · R2S2" },
  description: "Poshak, mukut and shringar for Laddu Gopal, Radha Krishna, Mata Rani and more. Sized by idol height, made by hand in Vrindavan, Jaipur and Varanasi.",
};

export const viewport: Viewport = { themeColor: "#F7F2EA", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${instrument.variable} ${bodoni.variable} ${tiro.variable}`}>
      <body>
        <Script id="r2s2-motion-flags" strategy="beforeInteractive">{`(function(d){d.classList.add('rv');try{if(sessionStorage.getItem('r2s2.doors')||matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('doors-seen')}catch(e){}})(document.documentElement)`}</Script>
        <StoreProvider>{children}<MotionRoot /></StoreProvider>
      </body>
    </html>
  );
}
