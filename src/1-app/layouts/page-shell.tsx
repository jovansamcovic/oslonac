import type { ReactNode } from "react";

import { BottomNavigation } from "@/src/3-widgets/bottom-navigation";
import { SiteFooter } from "@/src/3-widgets/site-footer";
import { SiteHeader } from "@/src/3-widgets/site-header";

/** Zajednički okvir svih stranica: header, sadržaj, footer, mobilni meni. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <BottomNavigation />
    </>
  );
}
