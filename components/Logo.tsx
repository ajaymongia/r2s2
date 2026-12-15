import Image from "next/image";
/** The R2S2 emblem: peacock-feather chakra, bansuri and lotus, with राधा राधा श्याम श्याम.
 *  On dark surfaces pass `plate` so it sits on an ivory disc and the navy tagline stays legible. */
export function Mark({ size = 40, className, plate }: { size?: number; color?: string; bg?: string; className?: string; plate?: boolean }) {
  const h = Math.round((size * 1264) / 1238);
  const img = <Image src={size > 120 ? "/brand/r2s2-logo.png" : "/brand/r2s2-logo-sm.png"} width={size} height={h} alt="R2S2, Radha Radha Shyam Shyam" className={plate ? undefined : className} priority={size >= 56} />;
  return plate ? <span className={"logo-plate " + (className ?? "")}>{img}</span> : img;
}

export function Wordmark({ className, tagline = true }: { className?: string; tagline?: boolean }) {
  return (
    <span className={"wordmark " + (className ?? "")}>
      <span className="wm-name">R2S2</span>
      {tagline && <span className="wm-tag">राधा राधा श्याम श्याम</span>}
    </span>
  );
}
