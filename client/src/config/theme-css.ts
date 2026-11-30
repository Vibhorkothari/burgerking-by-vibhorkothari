import type { SiteConfig } from "./types";

/** Maps config → :root CSS variables used by Tailwind @theme and inline SVG fills. */
export function buildThemeCss(config: SiteConfig): string {
  const c = config.colors;
  return `:root{
--color-red:${c.red};
--color-beige:${c.beige};
--color-mustard:${c.mustard};
--color-mustard-dark:${c.mustardDark};
--color-dark-red:${c.darkRed};
--color-orange:${c.orange};
--color-green:${c.green};
--color-blob-hover:${c.blobHover};
--color-loading-1:${c.loadingCurtain[0]};
--color-loading-2:${c.loadingCurtain[1]};
--color-loading-3:${c.loadingCurtain[2]};
}`;
}
