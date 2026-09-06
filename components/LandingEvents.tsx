"use client";
import { useEffect } from "react";
import { companyEntryUrl, landingEvent } from "@/lib/landing";
/** No new tracking service, advertising ID or API key. Existing GTM can consume dataLayer.
 * Clicks are intent events only: never emit sign_up, generate_lead or conversion here.
 */
export default function LandingEvents() {
  useEffect(() => {
    const win = window as Window & { dataLayer?: unknown[] };
    document.querySelectorAll<HTMLAnchorElement>('a[data-landing-action="signup"]').forEach((link) => {
      link.href = companyEntryUrl(link.href, window.location.href, link.dataset.placement || "unknown");
    });
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const mobileMenu = document.getElementById("mobile-menu") as HTMLDetailsElement | null;
      if (event.target.closest("#mobile-menu a") && mobileMenu) mobileMenu.open = false;
      const link = event.target.closest<HTMLElement>("[data-landing-action]");
      if (!link) return;
      try {
        const payload = landingEvent(link.dataset.landingAction || "unknown", link.dataset.placement || "unknown");
        win.dataLayer = win.dataLayer || [];
        win.dataLayer.push(payload);
        window.dispatchEvent(new CustomEvent("delivo:landing-click", { detail: payload }));
      } catch { /* Measurement must never prevent navigation. */ }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const menu = document.getElementById("mobile-menu") as HTMLDetailsElement | null;
      if (menu?.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); };
  }, []);
  return null;
}
