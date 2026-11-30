import type { SiteConfig } from "./types";

export const defaultSite: SiteConfig = {
  siteUrl: "http://localhost:3000",
  brand: {
    name: "Burger King by Vibhor Kothari",
    mark: "BURGER KING\nBY VIBHOR KOTHARI",
    originLine: "Smash patties · toasty buns · honest cravings",
    navKicker: "Smash burgers · served hot",
    loadingLine: "FIRING THE FLATTOP…",
    cursorHint: "Grab a tray…",
    legalName: "Burger King by Vibhor Kothari",
    navLogoLine1: "Burger King",
    navLogoLine2: "by Vibhor Kothari",
  },
  colors: {
    red: "#991b1b",
    beige: "#fffbeb",
    mustard: "#fbbf24",
    mustardDark: "#9a3412",
    darkRed: "#422006",
    orange: "#fb7185",
    green: "#4d7c0f",
    blobHover: "#1c1917",
    loadingCurtain: ["#7f1d1d", "#b45309", "#fbbf24"],
    sparkleA: "#fde68a",
    sparkleB: "#fecdd3",
  },
  seo: {
    titleSuffix: "Smash burgers & big flavor",
    description:
      "Burger King by Vibhor Kothari — smash burgers, bold type, and a warm flat-top story. Order from the menu, browse spices, or say hello.",
    keywords:
      "smash burgers,burger king,vibhor kothari,burger restaurant,menu,spices,contact",
    ogImageAlt: "Burger King by Vibhor Kothari — smash burgers preview",
  },
  assets: {
    heroBurger: "/img-webp/burgerH.webp",
    cheesyBurger: "/img-webp/cheesyBurger.webp",
    ctaImage: "/img-webp/cta.webp",
  },
  copy: {
    hero: {
      title: "THE STACK",
      badgeTL: "SEAR\nHOT",
      badgeBR: "CRISP\nEDGE",
      imageAlt: "Smashed burger hero — Burger King by Vibhor Kothari",
      bottomLeft:
        "We press patties on ripping-hot steel so the edges crackle while the center stays loose and juicy—no shy browning, no half-measures.",
      bottomRight:
        "House pickles, sharp cheddar, and a sweet-heat lacquer finish the stack—layered like a story you can taste.",
    },
    about: {
      eyebrow: "BURGER KING",
      heading: "molten cheese raw heat",
      body:
        "Burger King by Vibhor Kothari is a flat-top smash shop: crisp edges, a loose juicy center, and a stack finished with house pickles, sharp cheddar, and a sweet-heat lacquer.",
      orderCta: "Order Now",
      imageAlts: [
        "Chef preparing a fresh smashed burger",
        "Close-up of melted cheese on a burger patty",
        "Open kitchen energy",
      ],
    },
    experience: {
      eyebrow: "EXPERIMENT",
      heading: "proof you can\ntaste in motion",
      statsLeft: "~510 kcal\nProtein-forward\nGrown-up ingredients",
      statsRight: "Farm-traceable\nLess noise\nMore appetite",
      mascotAlt: "Burger with hands mascot",
      flavorSticker: "BIG ENERGY",
    },
    ingredients: {
      eyebrow: "Micro plots",
      headings: ["Build", "Bold", "Ship", "Hot"],
    },
    takeaway: {
      desktopEyebrow: "HEAT MAP",
      desktopTitle: "ROUTES WORTH REPEATING",
      desktopBody:
        "Ship the same crave-worthy build anywhere your clients scroll—packaging, photography, and micro-motion stay on-brand end to end.",
      mobileTitle: "Same route new flavor loops.",
      mobileBody:
        "From moodboards to metrics—every scroll is a chance to prove you get the brand, the appetite, and the craft.",
      cities: [
        {
          name: "BERLIN",
          img: "/img-webp/berlin.webp",
          position: "right-[5vw] top-[50vw]",
          align: "items-end",
          rotate: "rotate-[7deg]",
          textAlign: "text-right",
          desc: "Grilled to perfection juicy, smoky, unforgettable.",
        },
        {
          name: "LONDON",
          img: "/img-webp/london.webp",
          position: "left-[35vw] top-[64vw]",
          align: "items-start",
          rotate: "-rotate-[7deg]",
          textAlign: "text-left",
          desc: "Sun-ripened tomatoes that bring natural sweetness and balance.",
        },
        {
          name: "NEW YORK",
          img: "/img-webp/newyork.webp",
          position: "right-[20vw] top-[80vw]",
          align: "items-end",
          rotate: "rotate-[12deg]",
          textAlign: "text-right",
          desc: "Rich, creamy cheese that folds into the story you are telling.",
        },
        {
          name: "SYDNEY",
          img: "/img-webp/sydney.webp",
          position: "left-[15vw] top-[105vw]",
          align: "items-start",
          rotate: "-rotate-[12deg]",
          textAlign: "text-left",
          desc: "Grilled to perfection juicy, smoky, unforgettable.",
        },
        {
          name: "TOKYO",
          img: "/img-webp/tokyo.webp",
          position: "right-[14vw] top-[130vw]",
          align: "items-end",
          rotate: "rotate-[6deg]",
          textAlign: "text-right",
          desc: "Soft, toasted buns crafted to hold everything together.",
        },
      ],
    },
    cta: {
      eyebrow: "MAKE IT REAL",
      heading: "ship the\nhype",
      body:
        "Late nights, long tables, or a first visit—Burger King by Vibhor Kothari keeps the griddle hot and the stack worth coming back for.",
      orderCta: "Order Now",
      imageAlt: "Premium smashed burger on a wooden board",
    },
    footer: {
      tagline: "Burger King by Vibhor Kothari · flat-top energy · built for cravings",
      copyright: "portfolio project",
      navLinks: [
        { label: "Home", href: "/" },
        { label: "Burgers", href: "/menu" },
        { label: "Spices", href: "/spices" },
        { label: "Contact", href: "/contact" },
      ],
    },
    nav: {
      burgersCtaHref: "/menu",
      burgersCtaLabel: "Burgers",
      menuCtaLabel: "Menu",
      menuItems: [
        { label: "Home", href: "/" },
        { label: "About", href: "/#about" },
        { label: "Our Spices", href: "/spices" },
        { label: "Locations", href: "/#map-desktop" },
        { label: "Contact", href: "/contact" },
      ],
    },
  },
};
