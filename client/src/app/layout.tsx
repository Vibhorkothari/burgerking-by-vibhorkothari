import type { Metadata } from "next";
import Link from "next/link";
import { Modak, Mouse_Memoirs } from "next/font/google";
import { buildThemeCss, getSiteConfig } from "@/config";
import Navbar from "@/components/Navbar";
import { SiteProvider } from "@/components/SiteProvider";
import { CartProvider } from "@/lib/cart";
import { CountryProvider } from "@/lib/country";
import "./globals.css";

const modak = Modak({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-modak-var",
  display: "swap",
});

const mouseMemoirs = Mouse_Memoirs({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-mouse-memoirs-var",
  display: "swap",
});

const site = getSiteConfig();
const title = `${site.brand.name} | ${site.seo.titleSuffix}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title,
  description: site.seo.description,
  keywords: site.seo.keywords,
  openGraph: {
    title,
    description: site.seo.description,
    siteName: site.brand.name,
    locale: "en_US",
    type: "website",
    url: site.siteUrl,
    images: [
      {
        url: "/img-webp/og-image.webp",
        width: 1200,
        height: 630,
        alt: site.seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.seo.description,
    images: ["/img-webp/og-image.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = getSiteConfig();
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${modak.variable} ${mouseMemoirs.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <style dangerouslySetInnerHTML={{ __html: buildThemeCss(config) }} />
        <SiteProvider value={config}>
          <CountryProvider>
          <CartProvider>
            <Navbar />
            <div className="min-h-screen bg-beige pb-16 pt-28 text-dark-red md:pt-32">{children}</div>
            <footer className="border-t border-black/10 bg-beige px-5 py-8 text-dark-red">
              <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-modak text-2xl uppercase leading-none text-red">{config.brand.name}</p>
                <nav className="flex flex-wrap gap-x-5 gap-y-2 font-mouse-memoirs text-lg uppercase">
                  {config.copy.footer.navLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="hover:text-red">
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
              <p className="mx-auto mt-4 max-w-6xl font-mouse-memoirs text-sm uppercase tracking-[0.14em] text-dark-red/60">
                © 2026 {config.brand.legalName}
              </p>
            </footer>
          </CartProvider>
          </CountryProvider>
        </SiteProvider>
      </body>
    </html>
  );
}
