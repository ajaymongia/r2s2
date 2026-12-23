import Link from "next/link";
import { Mark } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="nf">
      <Mark size={112} />
      <h1>We could not find this page</h1>
      <p>The link may be old, or the piece is no longer made.</p>
      <Link href="/">Back to home</Link>
    </main>
  );
}
