"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Cookieless page-view beacon → /api/track. No identifiers are stored client-side. */
export function AnalyticsBeacon({ locale }: { locale: string }) {
  const pathname = usePathname();
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (!pathname || last.current === pathname) return;
    if (navigator.doNotTrack === "1" || navigator.webdriver) return;
    const firstHit = last.current === null;
    last.current = pathname;
    const body = JSON.stringify({
      path: pathname,
      locale,
      // Only send the external referrer on the landing page view
      referrer: firstHit ? document.referrer : "",
      w: window.innerWidth,
    });
    try {
      const ok = navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }));
      if (!ok) fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } });
    } catch {
      /* ignore */
    }
  }, [pathname, locale]);
  return null;
}
