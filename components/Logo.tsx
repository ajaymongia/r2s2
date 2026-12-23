import { LETTER_R, MONO, WORD, WORD_ONLY } from "./brandPaths";

/* Brand book v2, pages 15 to 22. One colour per ground: maroon on ivory, sandal or white; ivory or gold on maroon.
   Never add a shadow, tilt it, outline it or put it on a busy picture. Colour comes from the text colour around it. */

/** The logo at a given width. Under its smallest size (page 19) it steps down: stacked, monogram, small R tile. */
export function Mark({ size = 64, className }: { size?: number; className?: string; plate?: boolean }) {
  const cls = "r-logo " + (className ?? "");
  if (size < 40) return (
    <svg className={cls} width={size} height={size} viewBox="0 0 1000 1000" role="img" aria-label="R2S2">
      <rect width="1000" height="1000" fill="#7A1C2E" /><path transform="translate(230 190) scale(1.771)" d={LETTER_R} fill="#C9A24B" fillRule="evenodd" />
    </svg>
  );
  if (size < 64) return (
    <svg className={cls} width={size} height={Math.round(size * 0.728)} viewBox="0 0 1000 728" role="img" aria-label="R2S2" fill="currentColor"><path d={MONO} fillRule="evenodd" /></svg>
  );
  return (
    <svg className={cls} width={size} height={Math.round(size * 1.086)} viewBox="0 0 1000 1086" role="img" aria-label="R2S2" fill="currentColor"><path d={MONO} fillRule="evenodd" /><path d={WORD} fillRule="evenodd" /></svg>
  );
}

/** Horizontal logo for the website and app headers. 120 px is the smallest size. */
export function LogoH({ width = 136, className }: { width?: number; className?: string }) {
  return (
    <svg className={"r-logo " + (className ?? "")} width={width} height={Math.round(width / 2.996)} viewBox="0 0 2190 731" role="img" aria-label="R2S2" fill="currentColor">
      <path d={MONO} fillRule="evenodd" /><path d="M1096 52h6v562h-6z" fill="#C9A24B" /><path transform="translate(1206 177)" d={WORD_ONLY} fillRule="evenodd" />
    </svg>
  );
}
