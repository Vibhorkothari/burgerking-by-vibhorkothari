/**
 * Resolved brand + URL for this build/request.
 * Prefer `useSite()` in client components and `getSiteConfig()` on the server
 * so copy stays in sync with `SiteProvider`.
 */
import { getSiteConfig } from "@/config";

const snapshot = getSiteConfig();

export const brand = snapshot.brand;
export const siteUrl = snapshot.siteUrl;
