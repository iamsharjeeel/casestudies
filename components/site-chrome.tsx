"use client";

import { usePathname } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site-header";

// Standalone microsite routes render their own fully-branded header/footer
// and must never inherit the parent Voxility site chrome.
const STANDALONE_ROUTES = ["/xovera-npi"];

function isStandaloneRoute(pathname: string | null) {
  if (!pathname) return false;
  return STANDALONE_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

export function SiteChromeHeader() {
  const pathname = usePathname();
  if (isStandaloneRoute(pathname)) return null;
  return <SiteHeader />;
}

export function SiteChromeFooter() {
  const pathname = usePathname();
  if (isStandaloneRoute(pathname)) return null;
  return <SiteFooter />;
}
