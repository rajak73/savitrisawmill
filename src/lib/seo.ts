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
