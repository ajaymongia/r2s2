/** Bottom-navigation icons: one 24px grid, 1.7 stroke, rounded joins.
 *  Outline when idle, filled when the tab is active (cut-outs use even-odd so they work on light and dark glass). */
export type TabIconName = "home" | "categories" | "darshan" | "thakurji" | "bag";

const HOUSE = "M4 10.4 11.1 4.6a1.4 1.4 0 0 1 1.8 0L20 10.4V18.6a1.9 1.9 0 0 1-1.9 1.9H15v-4.8a1.2 1.2 0 0 0-1.2-1.2h-3.6A1.2 1.2 0 0 0 9 15.7v4.8H5.9A1.9 1.9 0 0 1 4 18.6z";
const SCREEN = "M7 5h10a3.5 3.5 0 0 1 3.5 3.5v7A3.5 3.5 0 0 1 17 19H7a3.5 3.5 0 0 1-3.5-3.5v-7A3.5 3.5 0 0 1 7 5z";
const PLAY = "M10.4 9.6v4.8a.6.6 0 0 0 .9.5l3.9-2.4a.6.6 0 0 0 0-1l-3.9-2.4a.6.6 0 0 0-.9.5z";
const PETAL_C = "M12 4.6c2.1 1.9 3.2 4.2 3.2 6.8 0 2.4-1.2 4.3-3.2 5.6-2-1.3-3.2-3.2-3.2-5.6 0-2.6 1.1-4.9 3.2-6.8z";
const PETAL_L = "M8.4 9.4C6.6 8.7 4.7 8.8 3.1 9.5c.7 3.8 3.6 6.9 8.9 7.5-2.4-1.6-3.7-4.3-3.6-7.6z";
const PETAL_R = "M15.6 9.4c1.8-.7 3.7-.6 5.3.1-.7 3.8-3.6 6.9-8.9 7.5 2.4-1.6 3.7-4.3 3.6-7.6z";
const BAG = "M5.6 8.2h12.8a.9.9 0 0 1 .9 1l-.8 9.6a2 2 0 0 1-2 1.8H7.5a2 2 0 0 1-2-1.8l-.8-9.6a.9.9 0 0 1 .9-1z";

export function TabIcon({ name, on, size = 24 }: { name: TabIconName; on?: boolean; size?: number }) {
  const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const solid = { fill: "currentColor", stroke: "currentColor", strokeWidth: 1.7, strokeLinejoin: "round" as const };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className={"tab-ico" + (on ? " on" : "")}>
      {name === "home" && <path d={HOUSE} {...(on ? solid : line)} />}
      {name === "categories" && (
        <g {...(on ? solid : line)}>
          <rect x="4" y="4" width="6.6" height="6.6" rx="1.8" />
          <rect x="13.4" y="4" width="6.6" height="6.6" rx="1.8" />
          <rect x="4" y="13.4" width="6.6" height="6.6" rx="1.8" />
          <circle cx="16.7" cy="16.7" r="3.3" />
        </g>
      )}
      {name === "darshan" && (on
        ? <path d={SCREEN + PLAY} fill="currentColor" fillRule="evenodd" stroke="currentColor" strokeWidth={1.7} strokeLinejoin="round" />
        : <g {...line}><path d={SCREEN} /><path d={PLAY} /></g>)}
      {name === "thakurji" && (
        <g {...line}>
          <path d={PETAL_L} fill={on ? "currentColor" : "none"} fillOpacity={on ? 0.32 : undefined} />
          <path d={PETAL_R} fill={on ? "currentColor" : "none"} fillOpacity={on ? 0.32 : undefined} />
          <path d={PETAL_C} fill={on ? "currentColor" : "none"} />
          <path d="M7.5 20h9" />
        </g>
      )}
      {name === "bag" && (
        <g {...(on ? solid : line)}>
          <path d={BAG} />
          <path d="M9 8.2V7.4a3 3 0 0 1 6 0v.8" fill="none" />
        </g>
      )}
    </svg>
  );
}
