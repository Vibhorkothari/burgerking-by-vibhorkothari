import type { Metadata } from "next";
import { Modak, Mouse_Memoirs } from "next/font/google";
import { buildThemeCss, getSiteConfig } from "@/config";
import { SiteProvider } from "@/components/SiteProvider";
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
        <SiteProvider value={config}>{children}</SiteProvider>
      </body>
    </html>
  );
}
