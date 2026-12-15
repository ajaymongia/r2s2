/* Line icons, 24px grid, 1.5 stroke. Drawn for R2S2. */
const P: Record<string, string> = {
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4",
  bag: "M5 8h14l-1 12H6L5 8Zm4 0V7a3 3 0 0 1 6 0v1",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c1-3.5 3.8-5 7-5s6 1.5 7 5",
  menu: "M4 7h16M4 12h16M4 17h10",
  close: "M6 6l12 12M18 6 6 18",
  chevronDown: "m6 9 6 6 6-6",
  chevronRight: "m9 6 6 6-6 6",
  chevronLeft: "m15 6-6 6 6 6",
  arrowRight: "M5 12h14m-5-5 5 5-5 5",
  arrowLeft: "M19 12H5m5-5-5 5 5 5",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  check: "m5 12.5 4.5 4.5L19 7",
  ruler: "M4 16 16 4l4 4L8 20l-4-4Zm3-1 1.5 1.5M10 12l1.5 1.5M13 9l1.5 1.5M16 6l1.5 1.5",
  truck: "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  shield: "M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4",
  refresh: "M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9M18 3v4h-4M6 21v-4h4",
  hand: "M8 13V6.5a1.5 1.5 0 0 1 3 0V12m0-6.5V5a1.5 1.5 0 0 1 3 0v7m0-5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-2.5 0-4-1-5.5-3L4 14.5a1.5 1.5 0 0 1 2.3-1.9L8 14.5",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5-2.5 3.5-5.5 3.5-9S14.5 5.5 12 3m0 18c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3M3.5 9h17M3.5 15h17",
  gift: "M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1-2.5-5-3.5-5-1s3 1 5 1Zm0 0c1-2.5 5-3.5 5-1s-3 1-5 1Z",
  chat: "M12 20a8 8 0 1 0-7-4.1L4 20l4.2-1A8 8 0 0 0 12 20Zm-3.5-9.5c0 2.5 2.5 5 5 5l1.3-1.3-1.8-1-.8.8c-.9-.4-1.6-1.1-2-2l.8-.8-1-1.8-1.5 1.1Z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4m8-4v4",
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  play: "M8 5v14l11-7L8 5Z",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Zm9.5 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  filter: "M4 6h16M7 12h10M10 18h4",
  star: "m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8L12 3.5Z",
  share: "M12 15V4m0 0L8 8m4-4 4 4M5 12v7h14v-7",
  diya: "M4 13h16c0 3.5-3.6 6-8 6s-8-2.5-8-6Zm8-3c-1.4-1.3-1.6-3.2 0-6 1.6 2.8 1.4 4.7 0 6Z",
  lotus: "M12 19c-4 0-8-2-8-5 2.5 0 5 1 8 5Zm0 0c4 0 8-2 8-5-2.5 0-5 1-8 5Zm0 0c-2.5-2-3.5-4.5-3.5-7S10 7 12 5c2 2 3.5 4.5 3.5 7s-1 5-3.5 7Z",
  scissors: "M6 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm0 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm2-3L20 5M8 6l12 13",
  camera: "M4 8h3l2-2.5h6L17 8h3v11H4V8Zm8 8.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16Zm4 4a2 2 0 0 0 4 0",
  video: "M3 7h12v10H3zM15 10l6-3v10l-6-3",
  upi: "M7 4 4 20h4l3-16H7Zm6 0-3 16h4l6-8-7-8Z",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  cash: "M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 10v4m12-4v4",
  bank: "M4 10h16M5 10v8m4.5-8v8m5-8v8M19 10v8M3 20h18M12 3 3 8h18l-9-5Z",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
  sparkles: "M12 4v4m0 8v4M4 12h4m8 0h4",
  pin: "M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  leaf: "M5 19C5 10 10 5 20 4c-1 10-6 15-15 15Zm0 0 8-8",
  box: "M4 8 12 4l8 4v8l-8 4-8-4V8Zm0 0 8 4 8-4M12 12v8",
  more: "M6 12h.01M12 12h.01M18 12h.01",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-13v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4",
  moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z",
};

export function Icon({ name, size = 20, stroke = 1.5, className, fill }: { name: keyof typeof P | string; size?: number; stroke?: number; className?: string; fill?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ?? "none"} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={P[name] ?? ""} />
    </svg>
  );
}
