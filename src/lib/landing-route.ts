"use client";

import { useSelectedLayoutSegment } from "next/navigation";

/**
 * True when the current page is the landing page, whether it was reached at
 * /lp/ (paid traffic) or at / on sikadigital.com, where next.config rewrites
 * the root to /home-landing/. The client offer pages (/offers/...) use the
 * same stripped-back header and footer.
 *
 * Uses the resolved route segment rather than the URL: after a rewrite the
 * URL is "/", which would otherwise look like the full-site homepage.
 */
export function useIsLanding() {
  const segment = useSelectedLayoutSegment();
  return segment === "lp" || segment === "home-landing" || segment === "offers";
}

/** True on the unlisted client offer pages (/offers/...). */
export function useIsOffer() {
  return useSelectedLayoutSegment() === "offers";
}
