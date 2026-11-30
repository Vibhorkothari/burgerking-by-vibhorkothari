"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CountrySelect from "@/components/CountrySelect";
import { useCart } from "@/lib/cart";
import { useSite } from "./SiteProvider";

export default function Navbar() {
  const { brand, copy } = useSite();
  const { count } = useCart();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <div
        className={`fixed inset-0 z-[998] bg-red/30 backdrop-blur-md transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden
        onClick={() => setMenuOpen(false)}
      />
      <header className="fixed top-0 left-0 z-[999] w-full border-b border-black/10 shadow-md">
        <div className="flex items-center justify-between bg-beige/95 px-[2.5vw] py-[0.75vw] backdrop-blur-md max-md:px-[4vw] max-md:py-[3vw]">
          <Link
            href="/"
            className="group flex min-w-0 max-w-[58%] flex-col gap-0.5 sm:max-w-[46%]"
          >
            <span className="truncate font-modak uppercase leading-none text-red transition group-hover:opacity-90 text-[clamp(1.15rem,2.4vw,2rem)] tracking-tight">
              {brand.navLogoLine1}
            </span>
            <span className="truncate font-mouse-memoirs text-[clamp(0.68rem,1.1vw,0.95rem)] uppercase leading-tight tracking-[0.14em] text-dark-red/80">
              {brand.navLogoLine2}
            </span>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
            {copy.nav.menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mouse-memoirs text-lg uppercase tracking-wide text-dark-red transition hover:text-red"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <CountrySelect />
            <a
              data-cursor-hide
              className="font-mouse-memoirs flex items-center justify-center rounded-full bg-red px-4 py-2 text-[clamp(0.8rem,1.2vw,1.05rem)] uppercase tracking-wide text-beige transition-all duration-300 hover:scale-105 hover:bg-black sm:px-5"
              href={copy.nav.burgersCtaHref}
            >
              <span className="group relative inline-block overflow-hidden">
                <span className="block translate-y-0 transition-all duration-300 group-hover:-translate-y-full">
                  {copy.nav.burgersCtaLabel}
                </span>
                <span
                  className="absolute inset-0 block h-full w-full translate-y-full transition-all duration-300 group-hover:translate-y-0"
                  aria-hidden="true"
                >
                  {copy.nav.burgersCtaLabel}
                </span>
              </span>
            </a>

            <Link
              href="/order"
              className="relative rounded-full border border-black/15 px-4 py-2 font-mouse-memoirs text-[clamp(0.8rem,1.2vw,1.05rem)] uppercase tracking-wide text-dark-red transition hover:border-red hover:text-red"
            >
              Tray
              {count > 0 ? (
                <span className="ml-2 inline-flex min-w-6 items-center justify-center rounded-full bg-red px-1.5 text-sm text-beige">
                  {count}
                </span>
              ) : null}
            </Link>

            <div className="relative lg:hidden">
              <button
                type="button"
                data-cursor-hide
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-black/20 bg-transparent px-3.5 py-2 transition-all duration-400 hover:scale-105 hover:border-black sm:px-4"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                aria-controls="main-menu"
              >
                <span className="font-mouse-memoirs flex items-center justify-center uppercase text-[clamp(0.8rem,1.2vw,1.05rem)] tracking-wide text-black">
                  <span className="group relative inline-block overflow-hidden">
                    <span className="block translate-y-0 transition-all duration-300 group-hover:-translate-y-full">
                      {copy.nav.menuCtaLabel}
                    </span>
                    <span
                      className="absolute inset-0 block h-full w-full translate-y-full transition-all duration-300 group-hover:translate-y-0"
                      aria-hidden="true"
                    >
                      {copy.nav.menuCtaLabel}
                    </span>
                  </span>
                </span>
                <div className="relative h-3.5 w-3.5 shrink-0">
                  <span
                    className={`absolute left-0 block h-0.5 w-full origin-center rounded-full bg-black transition-all duration-300 ${
                      menuOpen
                        ? "top-1/2 -translate-y-1/2 rotate-45"
                        : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-1/2 block h-0.5 w-[70%] origin-center -translate-y-1/2 rounded-full bg-black transition-all duration-300 ${
                      menuOpen ? "scale-0 opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 block h-0.5 w-full origin-center rounded-full bg-black transition-all duration-300 ${
                      menuOpen
                        ? "bottom-1/2 translate-y-1/2 -rotate-45"
                        : ""
                    }`}
                  />
                </div>
              </button>

              <div
                id="main-menu"
                role="menu"
                className={`absolute right-0 top-[calc(100%+0.7rem)] w-[min(18rem,86vw)] origin-top-right rounded-3xl bg-red p-5 shadow-[0_16px_40px_rgba(27,27,27,.25)] transition duration-200 sm:w-72 ${
                  menuOpen ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
                }`}
              >
                <div className="flex flex-col gap-1.5">
                  {copy.nav.menuItems.map((item) => (
                    <Link
                      key={item.label}
                      role="menuitem"
                      className="font-modak inline-block text-[1.65rem] uppercase leading-none text-beige transition-transform duration-300 hover:scale-105 hover:text-mustard sm:text-3xl"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="mt-4 border-t border-beige/20 pt-3">
                  <p className="font-mouse-memoirs text-sm uppercase tracking-[0.16em] text-beige/85">
                    {brand.originLine}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-1.5 bg-gradient-to-r from-red via-mustard to-mustard-dark" />
      </header>
    </>
  );
}
