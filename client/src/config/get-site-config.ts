import { defaultSite } from "./default-site";
import type { SiteColors, SiteConfig } from "./types";

function envStr(key: string, fallback: string): string {
  const v = process.env[key];
  return v?.trim() ? v.trim() : fallback;
}

function envHex(key: string, fallback: string): string {
  const v = process.env[key]?.trim();
  if (v && /^#[0-9A-Fa-f]{3,8}$/.test(v)) return v;
  return fallback;
}

function mergeColors(base: SiteColors): SiteColors {
  return {
    red: envHex("NEXT_PUBLIC_COLOR_PRIMARY", base.red),
    beige: envHex("NEXT_PUBLIC_COLOR_PAPER", base.beige),
    mustard: envHex("NEXT_PUBLIC_COLOR_MUSTARD", base.mustard),
    mustardDark: envHex("NEXT_PUBLIC_COLOR_MUSTARD_DARK", base.mustardDark),
    darkRed: envHex("NEXT_PUBLIC_COLOR_FOREGROUND", base.darkRed),
    orange: envHex("NEXT_PUBLIC_COLOR_ACCENT", base.orange),
    green: envHex("NEXT_PUBLIC_COLOR_GREEN", base.green),
    blobHover: envHex("NEXT_PUBLIC_COLOR_BLOB_HOVER", base.blobHover),
    loadingCurtain: [
      envHex("NEXT_PUBLIC_COLOR_LOADING_1", base.loadingCurtain[0]),
      envHex("NEXT_PUBLIC_COLOR_LOADING_2", base.loadingCurtain[1]),
      envHex("NEXT_PUBLIC_COLOR_LOADING_3", base.loadingCurtain[2]),
    ] as const,
    sparkleA: envHex("NEXT_PUBLIC_COLOR_SPARKLE_A", base.sparkleA),
    sparkleB: envHex("NEXT_PUBLIC_COLOR_SPARKLE_B", base.sparkleB),
  };
}

/** Full site config — env overrides optional `NEXT_PUBLIC_*` keys. */
export function getSiteConfig(): SiteConfig {
  const siteUrl = envStr("NEXT_PUBLIC_SITE_URL", defaultSite.siteUrl);

  const markFromEnv = process.env.NEXT_PUBLIC_BRAND_MARK?.trim();
  const mark =
    markFromEnv?.includes("|")
      ? markFromEnv.split("|").join("\n")
      : markFromEnv ?? defaultSite.brand.mark;

  return {
    ...defaultSite,
    siteUrl,
    brand: {
      ...defaultSite.brand,
      name: envStr("NEXT_PUBLIC_BRAND_NAME", defaultSite.brand.name),
      mark,
      legalName: envStr("NEXT_PUBLIC_BRAND_LEGAL", defaultSite.brand.legalName),
      originLine: envStr("NEXT_PUBLIC_BRAND_ORIGIN", defaultSite.brand.originLine),
      loadingLine: envStr("NEXT_PUBLIC_BRAND_LOADING", defaultSite.brand.loadingLine),
      cursorHint: envStr("NEXT_PUBLIC_BRAND_CURSOR", defaultSite.brand.cursorHint),
      navLogoLine1: envStr("NEXT_PUBLIC_NAV_LOGO_1", defaultSite.brand.navLogoLine1),
      navLogoLine2: envStr("NEXT_PUBLIC_NAV_LOGO_2", defaultSite.brand.navLogoLine2),
      navKicker: envStr("NEXT_PUBLIC_BRAND_NAV_KICKER", defaultSite.brand.navKicker),
    },
    colors: mergeColors(defaultSite.colors),
    seo: {
      ...defaultSite.seo,
      titleSuffix: envStr("NEXT_PUBLIC_SEO_TITLE_SUFFIX", defaultSite.seo.titleSuffix),
      description: envStr("NEXT_PUBLIC_SEO_DESCRIPTION", defaultSite.seo.description),
      keywords: envStr("NEXT_PUBLIC_SEO_KEYWORDS", defaultSite.seo.keywords),
      ogImageAlt: envStr("NEXT_PUBLIC_SEO_OG_ALT", defaultSite.seo.ogImageAlt),
    },
    assets: {
      ...defaultSite.assets,
      heroBurger: envStr("NEXT_PUBLIC_ASSET_HERO", defaultSite.assets.heroBurger),
      cheesyBurger: envStr("NEXT_PUBLIC_ASSET_CHEESY", defaultSite.assets.cheesyBurger),
      ctaImage: envStr("NEXT_PUBLIC_ASSET_CTA", defaultSite.assets.ctaImage),
    },
  };
}
