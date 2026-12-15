import type { CSSProperties, ReactNode } from "react";

/** CSS-only marquee. Content is duplicated once for a seamless loop. */
export function Marquee({ items, className = "", dur = "40s", gap = "40px", reverse }: { items: ReactNode[]; className?: string; dur?: string; gap?: string; reverse?: boolean }) {
  const row = items.map((it, k) => <span key={k} className="mq-item">{it}</span>);
  return (
    <div className={"mq " + (reverse ? "rev " : "") + className} style={{ ["--mq-dur" as string]: dur, ["--mq-gap" as string]: gap } as CSSProperties}>
      <div className="mq-track">{row}</div>
      <div className="mq-track" aria-hidden>{row}</div>
    </div>
  );
}
