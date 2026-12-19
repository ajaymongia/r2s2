"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/components/Store";
import { Icon } from "@/components/Icon";
import { fmtPhone } from "@/lib/address";
import { SignInGate } from "../_components/AccountKit";

const NAV = [
  { href: "/account", label: "Overview", icon: "grid" },
  { href: "/account/orders", label: "Orders", icon: "box" },
  { href: "/account/addresses", label: "Addresses", icon: "pin" },
  { href: "/account/payments", label: "Payment methods", icon: "card" },
  { href: "/account/profile", label: "Profile", icon: "user" },
];

const GATE: Record<string, { title: string; text: string; icon: string }> = {
  "/account/orders": { title: "Login to see your orders", text: "Track each order from hand-finishing to your door, reorder in one click and get help with exchanges.", icon: "box" },
  "/account/addresses": { title: "Login to manage addresses", text: "Saved addresses belong to your account, so only you can see them.", icon: "pin" },
  "/account/payments": { title: "Login to manage payment methods", text: "Save UPI IDs for faster checkout. Card numbers are never stored.", icon: "card" },
  "/account/profile": { title: "Login to see your profile", text: "Your name, mobile number and email for invoices.", icon: "user" },
};

export function AccountShell({ children }: { children: React.ReactNode }) {
  const s = useStore();
  const path = usePathname();
  const router = useRouter();
  const here = NAV.find((n) => n.href === path) ?? NAV[0];

  const crumbs = (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link><span>/</span>
      {path === "/account" ? <span aria-current="page">My account</span> : <><Link href="/account">My account</Link><span>/</span><span aria-current="page">{here.label}</span></>}
    </nav>
  );

  if (!s.ready) return <div className="acw"><div className="acw-load" aria-busy="true" /></div>;

  if (!s.user) {
    const g = GATE[path] ?? { title: "Login to your account", text: "See your orders, saved addresses and payment methods, and check out faster.", icon: "user" };
    return (
      <div className="acw acw-guest">
        {crumbs}
        <h1 className="acw-h1">My account</h1>
        <SignInGate title={g.title} text={g.text} next={path} icon={g.icon} />
        <div className="acw-guest-more">
          <Link href="/my-thakurji" className="acw-guest-card"><Icon name="ruler" size={22} /><span><b>My Thakurji</b>Save sizes so every page shows what fits. No login needed.</span><Icon name="chevronRight" size={18} /></Link>
          <Link href="/info/faq" className="acw-guest-card"><Icon name="chat" size={22} /><span><b>Help and FAQs</b>Shipping, exchanges and the Fit Promise.</span><Icon name="chevronRight" size={18} /></Link>
        </div>
      </div>
    );
  }

  const initials = s.user.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="acw">
      {crumbs}
      <div className="acw-grid">
        <aside className="acw-side">
          <div className="acw-me">
            <span className="acw-av">{initials}</span>
            <span><b>{s.user.name}</b><em>{fmtPhone(s.user.phone)}</em></span>
          </div>
          <nav className="acw-nav" aria-label="Account">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={path === n.href ? "on" : ""} aria-current={path === n.href ? "page" : undefined}>
                <Icon name={n.icon} size={18} />{n.label}
                {n.href === "/account/orders" && s.orders.length > 0 && <i>{s.orders.length}</i>}
              </Link>
            ))}
            <span className="acw-nav-sep" />
            <Link href="/my-thakurji"><Icon name="ruler" size={18} />My Thakurji</Link>
            <Link href="/my-thakurji#saved"><Icon name="heart" size={18} />Saved{s.wishlist.length > 0 && <i>{s.wishlist.length}</i>}</Link>
            <Link href="/info/faq"><Icon name="chat" size={18} />Help and FAQs</Link>
            <button type="button" className="acw-out" onClick={() => { s.signOut(); s.notify("Signed out"); router.push("/"); }}><Icon name="arrowRight" size={18} />Sign out</button>
          </nav>
        </aside>
        <main className="acw-main">{children}</main>
      </div>
    </div>
  );
}
