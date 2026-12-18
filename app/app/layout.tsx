import type { Metadata, Viewport } from "next";
import "./app.css";
import "./app-v2.css";
import { Shell } from "./_components/Shell";

export const metadata: Metadata = { title: "App", description: "The R2S2 app: festival countdowns, your Thakurji's wardrobe, poshak and temple ittar and UPI-first checkout." };
export const viewport: Viewport = { themeColor: "#1C7C73", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
