/**
 * Public origin of the deployed site, used to build absolute canonical and
 * og:url values (crawlers and social cards ignore relative ones).
 * Set VITE_SITE_URL at build time when the site moves to its own domain,
 * and update public/sitemap.xml to match.
 */
const DEFAULT_SITE_URL = "https://savitrisawmill.lovable.app";

export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || DEFAULT_SITE_URL
).replace(/\/+$/, "");

/** Turns a site path such as "/contact" into an absolute URL on SITE_URL. */
export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

/** Social preview image served from public/og-image.jpg (1200x630). */
export const OG_IMAGE_URL = absoluteUrl("/og-image.jpg");

/**
 * LocalBusiness structured data for Google (business name, address, phone,
 * hours in search results and Maps). Only emitted when
 * VITE_LOCAL_BUSINESS_SCHEMA=on, because Google penalises schema that does
 * not match the real business: turn it on once COMPANY in
 * src/lib/site-data.ts holds the real address and phone number.
 */
export function localBusinessJsonLd(company: {
  name: string;
  phone: string;
  email: string;
  address: string;
  established: number;
}): string | null {
  if (import.meta.env.VITE_LOCAL_BUSINESS_SCHEMA !== "on") return null;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: company.name,
    url: `${SITE_URL}/`,
    image: OG_IMAGE_URL,
    telephone: company.phone,
    email: company.email,
    address: company.address,
    foundingDate: String(company.established),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    areaServed: "IN",
  }).replace(/</g, "\\u003c");
}

/** Google Analytics 4 id from VITE_GA_MEASUREMENT_ID, or null when unset or malformed. */
export const GA_MEASUREMENT_ID: string | null = (() => {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
  return id && /^G-[A-Z0-9]+$/.test(id) ? id : null;
})();
