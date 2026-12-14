/** Canonical public site origin for SEO metadata, sitemap, and robots. */
export const DEFAULT_SITE_URL = "https://www.tbhfdn.org";

/**
 * Public site base URL. Set `NEXT_PUBLIC_SITE_URL` in Vercel (e.g. https://www.tbhfdn.org).
 */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/$/, "");
  }
  return DEFAULT_SITE_URL;
}

/** Absolute URL for a site path (path must start with `/`). */
export function absoluteSiteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}