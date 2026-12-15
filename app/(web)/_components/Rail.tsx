"use client";
import { useRef, type ReactNode } from "react";
import { Icon } from "@/components/Icon";

export function Rail({ children, label, stagger }: { children: ReactNode; label: string; stagger?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="rail">
      <div className="rail-track" ref={ref} role="list" aria-label={label} data-stagger={stagger ? "" : undefined}>{children}</div>
      <div className="rail-nav">
        <button aria-label="Previous" onClick={() => go(-1)}><Icon name="arrowLeft" /></button>
        <button aria-label="Next" onClick={() => go(1)}><Icon name="arrowRight" /></button>
      </div>
    </div>
  );
}
