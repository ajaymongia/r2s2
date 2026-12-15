import { ViewTransition } from "react";

/* Every page in the store fades and rises in on navigation (Link and router.push are transitions).
   The header, bag and cursor live in the layout, so they stay still. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="r2-page-in" exit="r2-page-out" default="none">
      <div className="r2-page">{children}</div>
    </ViewTransition>
  );
}
