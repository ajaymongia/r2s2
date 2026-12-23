import Image from "next/image";
import { ARCH } from "./brandPaths";
/* R2S2 ornament set: drawn, not downloaded. All colours come from currentColor or brand hues. */

/** A woven zari border: two rules with a repeating four-petal motif. */
export function ZariBand({ id = "zari", className = "", tone = "currentColor" }: { id?: string; className?: string; tone?: string }) {
  return (
    <svg className={"zari " + className} width="100%" height="22" aria-hidden focusable="false" style={{ color: tone }}>
      <defs>
        <pattern id={id} width="40" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 2.5H40M0 19.5H40" stroke="currentColor" strokeWidth=".8" />
          <path d="M0 5H40M0 17H40" stroke="currentColor" strokeWidth=".4" opacity=".6" />
          <g fill="currentColor" transform="translate(20 11)">
            <ellipse rx="1.8" ry="4.2" />
            <ellipse rx="1.8" ry="4.2" transform="rotate(90)" />
            <ellipse rx="1.2" ry="3.2" transform="rotate(45)" opacity=".6" />
            <ellipse rx="1.2" ry="3.2" transform="rotate(-45)" opacity=".6" />
            <circle r="1.3" fill="var(--zari-bg, #fff)" />
          </g>
          <path d="M3 11 L6.5 8 L10 11 L6.5 14Z M30 11 L33.5 8 L37 11 L33.5 14Z" fill="currentColor" opacity=".75" />
          <circle cx="0" cy="11" r="1.1" fill="currentColor" /><circle cx="40" cy="11" r="1.1" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="22" fill={`url(#${id})`} />
    </svg>
  );
}

const ARC = (t: number) => {
  // quadratic from (0,4) via (48,40) to (96,4)
  const x = 2 * (1 - t) * t * 48 + t * t * 96;
  const y = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * 40 + t * t * 4;
  return [x, y] as const;
};

/** A marigold toran that sways a little, as if a door has just opened. */
export function Toran({ id = "toran", className = "" }: { id?: string; className?: string }) {
  const balls = [0.12, 0.24, 0.36, 0.5, 0.64, 0.76, 0.88].map(ARC);
  return (
    <svg className={"toran " + className} width="100%" height="70" aria-hidden focusable="false">
      <defs>
        <radialGradient id={id + "-o"} cx=".38" cy=".35" r=".75"><stop offset="0" stopColor="#FFD27A" /><stop offset=".55" stopColor="#F28C0F" /><stop offset="1" stopColor="#B4470B" /></radialGradient>
        <radialGradient id={id + "-y"} cx=".38" cy=".35" r=".75"><stop offset="0" stopColor="#FFF1B0" /><stop offset=".55" stopColor="#F5B81C" /><stop offset="1" stopColor="#C27C0A" /></radialGradient>
        <pattern id={id} width="96" height="70" patternUnits="userSpaceOnUse">
          <animateTransform attributeName="patternTransform" type="skewX" values="-1.6;1.6;-1.6" dur="7s" repeatCount="indefinite" />
          <path d="M0 4 Q48 40 96 4" fill="none" stroke="#6B4A1F" strokeWidth="1" opacity=".6" />
          {balls.map(([x, y], k) => (
            <g key={k} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <circle r="5.6" fill={`url(#${id}-${k % 2 ? "y" : "o"})`} />
              <circle r="5.6" fill="none" stroke="rgba(120,40,0,.25)" strokeDasharray="1.5 1.2" />
            </g>
          ))}
          <g transform="translate(48 38)">
            <path d="M0 0 C5 6 5 15 0 22 C-5 15 -5 6 0 0Z" fill="#4D7C0F" transform="rotate(-18)" />
            <path d="M0 0 C5 6 5 15 0 22 C-5 15 -5 6 0 0Z" fill="#3F6212" transform="rotate(18)" />
            <path d="M0 2 V20" stroke="#A3C26B" strokeWidth=".6" transform="rotate(-18)" />
          </g>
          <g>
            {[10, 21, 32].map((y, k) => <circle key={y} cx="0" cy={y} r="4.6" fill={`url(#${id}-${k % 2 ? "o" : "y"})`} />)}
            {[10, 21, 32].map((y, k) => <circle key={"r" + y} cx="96" cy={y} r="4.6" fill={`url(#${id}-${k % 2 ? "o" : "y"})`} />)}
            <path d="M0 37 C4 43 4 52 0 60 C-4 52 -4 43 0 37Z M96 37 C100 43 100 52 96 60 C92 52 92 43 96 37Z" fill="#4D7C0F" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="70" fill={`url(#${id})`} />
    </svg>
  );
}

/** Rule, lotus, rule: a quiet divider for section heads. */
export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg className={"flourish " + className} width="220" height="24" viewBox="0 0 220 24" aria-hidden focusable="false">
      <path className="fl-line" d="M2 13H86M134 13H218" stroke="currentColor" strokeWidth=".8" pathLength="1" />
      <circle cx="90" cy="13" r="1.6" fill="currentColor" /><circle cx="130" cy="13" r="1.6" fill="currentColor" />
      <g className="fl-lotus" fill="currentColor">
        <path d="M110 1 C114.5 6.5 114.5 15 110 20.5 C105.5 15 105.5 6.5 110 1Z" />
        <path d="M110 20.5 C102 19 96.5 13 95.5 6.5 C101.5 8.5 106.5 13 110 20.5Z" opacity=".8" />
        <path d="M110 20.5 C118 19 123.5 13 124.5 6.5 C118.5 8.5 113.5 13 110 20.5Z" opacity=".8" />
        <path d="M100 22.5 H120" stroke="currentColor" strokeWidth="1" />
      </g>
    </svg>
  );
}

/** A thin-line mandala used as a slow-turning watermark. */
export function Mandala({ className = "" }: { className?: string }) {
  const r24 = Array.from({ length: 24 }, (_, i) => i * 15);
  const r12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const dots = Array.from({ length: 48 }, (_, i) => i * 7.5);
  return (
    <svg className={"mandala " + className} viewBox="-100 -100 200 200" aria-hidden focusable="false" fill="none" stroke="currentColor" strokeWidth=".5">
      <circle r="97" /><circle r="89" /><circle r="62" /><circle r="44" strokeDasharray="1 2" /><circle r="12" />
      {dots.map((a) => <circle key={a} r=".9" cx="0" cy="-93" transform={`rotate(${a})`} fill="currentColor" stroke="none" />)}
      {r24.map((a) => <path key={a} d="M0 -88 C7 -76 7 -66 0 -60 C-7 -66 -7 -76 0 -88Z" transform={`rotate(${a})`} />)}
      {r12.map((a) => <path key={a} d="M0 -60 C14 -46 13 -30 0 -18 C-13 -30 -14 -46 0 -60Z" transform={`rotate(${a + 15})`} />)}
      {r12.map((a) => <path key={"i" + a} d="M0 -42 C6 -34 6 -24 0 -16 C-6 -24 -6 -34 0 -42Z" transform={`rotate(${a})`} />)}
      {r24.map((a) => <path key={"t" + a} d="M0 -12 L2 -6 L0 -2 L-2 -6Z" transform={`rotate(${a})`} fill="currentColor" stroke="none" />)}
    </svg>
  );
}

/** A brass diya with a living flame. */
export function Diya({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <svg className={"diya " + className} width={size} height={size} viewBox="0 0 60 60" aria-hidden focusable="false">
      <defs>
        <linearGradient id="diya-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3D58A" /><stop offset=".5" stopColor="#C99632" /><stop offset="1" stopColor="#7A5414" /></linearGradient>
        <radialGradient id="diya-flame" cx=".5" cy=".75" r=".7"><stop offset="0" stopColor="#FFF7D6" /><stop offset=".35" stopColor="#FFD15C" /><stop offset=".75" stopColor="#F28C0F" /><stop offset="1" stopColor="#D9480F" stopOpacity=".9" /></radialGradient>
        <radialGradient id="diya-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#FFC94D" stopOpacity=".55" /><stop offset="1" stopColor="#FFC94D" stopOpacity="0" /></radialGradient>
      </defs>
      <circle className="diya-glow" cx="30" cy="24" r="22" fill="url(#diya-glow)" />
      <g className="diya-flame"><path d="M30 6 C35 15 38 23 30 33 C22 23 25 15 30 6Z" fill="url(#diya-flame)" /></g>
      <path d="M29.4 31 h1.2 v5 h-1.2z" fill="#3B2A14" />
      <path d="M5 37 Q30 60 55 37 Q52 33 46 34 Q30 41 14 34 Q8 33 5 37Z" fill="url(#diya-brass)" />
      <path d="M8 37.5 Q30 46 52 37.5" stroke="#FCE7B2" strokeWidth=".8" fill="none" opacity=".7" />
    </svg>
  );
}

/** Gold line that follows the jharokha arch. Stretches to its box. */
export function Jharokha({ className = "" }: { className?: string }) {
  return (
    <svg className={"jharokha " + className} viewBox="0 0 80 124.8" preserveAspectRatio="none" aria-hidden focusable="false">
      <path pathLength="1" vectorEffect="non-scaling-stroke" d={ARCH} />
    </svg>
  );
}

/** The jharokha from the brand book (page 50): maroon arch, gold inner line, one deity, always upright. */
export function Arch({ src, alt, className = "", priority, sizes = "(max-width: 700px) 45vw, 420px" }: { src: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  return (
    <span className={"archf " + className}>
      <svg viewBox="0 0 80 124.8" preserveAspectRatio="none" aria-hidden focusable="false">
        <path d={ARCH} fill="var(--arch, #7A1C2E)" />
        <path d={ARCH} transform="translate(3.6 4.6) scale(.91 .955)" fill="none" stroke="#C9A24B" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <Image src={src} alt={alt} width={1000} height={1250} sizes={sizes} priority={priority} />
    </span>
  );
}

/** Bead border, used to finish an edge. */
export const Beads = ({ className = "" }: { className?: string }) => <span className={"beads " + className} aria-hidden />;
