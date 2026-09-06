/** Forward only known campaign parameters to the company site; never to Kakao/Play. */
export const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "gclid", "dclid", "gbraid", "wbraid"] as const;
export function companyEntryUrl(href: string, landingUrl: string, placement: string): string {
  try {
    const target = new URL(href);
    if (target.origin !== "https://delivo-eight.vercel.app") return href;
    const landing = new URL(landingUrl);
    for (const key of CAMPAIGN_KEYS) {
      const value = landing.searchParams.get(key);
      if (value && value.length <= 256 && !/[\r\n]/.test(value)) target.searchParams.set(key, value);
    }
    target.searchParams.set("landing_source", "delivo_homepage");
    target.searchParams.set("landing_cta", placement.replace(/[^a-z0-9_-]/gi, "").slice(0, 40));
    return target.toString();
  } catch { return href; }
}
export function landingEvent(action: string, placement: string) {
  return { event: "delivo_landing_click", action, placement, page_type: "company_landing" };
}
