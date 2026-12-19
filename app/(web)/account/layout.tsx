import type { Metadata } from "next";
import { AccountShell } from "./AccountShell";

export const metadata: Metadata = { title: "My account · R2S2" };

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <AccountShell>{children}</AccountShell>;
}
