"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { Mark } from "@/components/Logo";
import { Splash } from "./Splash";
import { TabIcon, type TabIconName } from "./TabIcon";

const TABS: { href: string; icon: TabIconName; en: string; hi: string }[] = [
  { href: "/app", icon: "home", en: "Home", hi: "होम" },
  { href: "/app/shop", icon: "categories", en: "Categories", hi: "श्रेणियाँ" },
  { href: "/app/darshan", icon: "darshan", en: "Darshan", hi: "दर्शन" },
  { href: "/app/thakurji", icon: "thakurji", en: "Thakurji", hi: "ठाकुर जी" },
  { href: "/app/bag", icon: "bag", en: "Bag", hi: "बैग" },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { ready, onboarded, count, lang, toast } = useStore();
  const [time, setTime] = useState("9:41");
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    if (ready && !onboarded && path !== "/app/welcome") router.replace("/app/welcome");
  }, [ready, onboarded, path, router]);

  useEffect(() => {
    document.getElementById("m-screen")?.scrollTo({ top: 0 });
  }, [path]);

  useEffect(() => {
    const f = () => setTime(new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: false }));
    f();
    const id = setInterval(f, 30_000);
    return () => clearInterval(id);
  }, []);

  const dark = path.startsWith("/app/darshan") || path === "/app/welcome";
  const teal = path === "/app";
  const hideTabs = path.startsWith("/app/p/") || path === "/app/welcome" || path.startsWith("/app/order") || path.startsWith("/app/checkout");
  const active = (href: string) => (href === "/app" ? path === "/app" : path.startsWith(href));

  return (
    <div className="m-stage">
      <aside className="m-aside">
        <Link href="/" className="m-aside-back"><Icon name="arrowLeft" size={16} /> Website</Link>
        <Mark size={84} plate />
        <h1>The R2S2 app</h1>
        <p>For the daily seva, not just the shopping. Built mobile-first for the homes that dress their Thakurji every morning.</p>
        <ul>
          <li><Icon name="calendar" size={18} /> Festival countdowns with order-by dates</li>
          <li><Icon name="lotus" size={18} /> My Thakurji: sizes, wardrobe, weekly plan</li>
          <li><Icon name="play" size={18} /> Darshan: today’s shringar, shoppable</li>
          <li><Icon name="video" size={18} /> Free video shringar consults</li>
          <li><Icon name="upi" size={18} /> UPI-first checkout: UPI, cards, netbanking</li>
        </ul>
        <p className="m-aside-note">Interactive prototype. Your bag and Thakurji profile are shared with the website.</p>
      </aside>
      <div className="m-device">
        <div className="m-notch" aria-hidden />
        <div className={"m-status" + (splash || dark || teal || path.startsWith("/app/order") ? " light" : "")} aria-hidden>
          <span>{time}</span>
          <span className="m-status-r">
            <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="currentColor" /><rect x="4.5" y="5" width="3" height="6" rx="1" fill="currentColor" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="currentColor" /><rect x="13.5" y="0" width="3" height="11" rx="1" fill="currentColor" /></svg>
            <svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.5" stroke="currentColor" opacity=".4" fill="none" /><rect x="2" y="2" width="15" height="8" rx="2" fill="currentColor" /><rect x="23" y="4" width="1.5" height="4" rx=".75" fill="currentColor" opacity=".4" /></svg>
          </span>
        </div>
        <div className={"m-screen" + (dark ? " dark" : "") + (hideTabs ? " no-tabs" : "")} id="m-screen">
          {ready ? children : <div className="m-splash"><Mark size={96} /></div>}
        </div>
        {!hideTabs && (
          <nav className={"m-tabs" + (dark ? " dark" : "")} aria-label="App">
            {TABS.map((t) => (
              <Link key={t.href} href={t.href} className={active(t.href) ? "on" : ""} aria-current={active(t.href) ? "page" : undefined}>
                <span className="m-tab-ico" data-bag-target={t.href === "/app/bag" ? "" : undefined}>
                  <TabIcon name={t.icon} on={active(t.href)} />
                  {t.href === "/app/bag" && count > 0 && <i key={count} className="pop-in">{count}</i>}
                </span>
                <span className={lang === "hi" ? "deva" : ""}>{lang === "hi" ? t.hi : t.en}</span>
              </Link>
            ))}
            <span className="m-tabs-ind" aria-hidden style={{ ["--ti" as string]: Math.max(0, TABS.findIndex((t) => active(t.href))), opacity: TABS.some((t) => active(t.href)) ? 1 : 0 }} />
          </nav>
        )}
        <div className={"m-toast" + (toast ? " on" : "")} role="status" aria-live="polite"><Icon name="check" size={16} stroke={2.2} />{toast}</div>
        {splash && <Splash onDone={() => setSplash(false)} />}
        <div className="m-home-ind" aria-hidden />
      </div>
    </div>
  );
}
