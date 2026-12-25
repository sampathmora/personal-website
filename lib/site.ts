export const defaultSiteUrl = "https://sampathmora.vercel.app";

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? defaultSiteUrl;
}
