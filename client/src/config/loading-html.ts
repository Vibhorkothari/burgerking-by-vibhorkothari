import { LOADING_BURGER_INNER_HTML } from "@/components/loadingBurgerInnerHtml";
import type { SiteConfig } from "./types";

/** Applies sparkle colors to the static burger loader markup. */
export function getLoadingBurgerHtml(config: SiteConfig): string {
  const { sparkleA, sparkleB } = config.colors;
  return LOADING_BURGER_INNER_HTML.replaceAll("#fbbf24", sparkleA).replaceAll(
    "#2dd4bf",
    sparkleB
  );
}
