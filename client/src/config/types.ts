export type SiteColors = {
  red: string;
  beige: string;
  mustard: string;
  mustardDark: string;
  darkRed: string;
  orange: string;
  green: string;
  blobHover: string;
  loadingCurtain: readonly [string, string, string];
  sparkleA: string;
  sparkleB: string;
};

export type SiteBrand = {
  name: string;
  mark: string;
  originLine: string;
  /** Short line under the name in the nav (mobile-friendly) */
  navKicker: string;
  loadingLine: string;
  cursorHint: string;
  legalName: string;
  /** Navbar stacked lines (optional; main name uses `name`) */
  navLogoLine1: string;
  navLogoLine2: string;
};

export type NavItem = { label: string; href: string };

export type CityCard = {
  name: string;
  img: string;
  position: string;
  align: string;
  rotate: string;
  textAlign: string;
  desc: string;
};

export type SiteCopy = {
  hero: {
    title: string;
    badgeTL: string;
    badgeBR: string;
    imageAlt: string;
    bottomLeft: string;
    bottomRight: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    body: string;
    orderCta: string;
    imageAlts: [string, string, string];
  };
  experience: {
    eyebrow: string;
    heading: string;
    statsLeft: string;
    statsRight: string;
    mascotAlt: string;
    flavorSticker: string;
  };
  ingredients: {
    eyebrow: string;
    headings: [string, string, string, string];
  };
  takeaway: {
    desktopEyebrow: string;
    desktopTitle: string;
    desktopBody: string;
    mobileTitle: string;
    mobileBody: string;
    cities: CityCard[];
  };
  cta: {
    eyebrow: string;
    heading: string;
    body: string;
    orderCta: string;
    imageAlt: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    navLinks: NavItem[];
  };
  nav: {
    burgersCtaHref: string;
    burgersCtaLabel: string;
    menuCtaLabel: string;
    menuItems: NavItem[];
  };
};

export type SiteSeo = {
  titleSuffix: string;
  description: string;
  keywords: string;
  ogImageAlt: string;
};

export type SiteAssets = {
  heroBurger: string;
  cheesyBurger: string;
  ctaImage: string;
};

export type SiteConfig = {
  siteUrl: string;
  brand: SiteBrand;
  colors: SiteColors;
  copy: SiteCopy;
  seo: SiteSeo;
  assets: SiteAssets;
};
