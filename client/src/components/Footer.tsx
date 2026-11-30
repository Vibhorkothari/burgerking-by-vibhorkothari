"use client";

/* eslint-disable @next/next/no-img-element -- GSAP float animation on footer strip */
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSite } from "./SiteProvider";

gsap.registerPlugin(ScrollTrigger);

const ingredients = [
  { src: "/img-webp/lettuce.webp", left: "12%", width: "11vw", delay: 0 },
  { src: "/img-webp/tomato.webp", left: "34%", width: "9vw", delay: 0.3 },
  { src: "/img-webp/cheese-logo.webp", left: "56%", width: "12vw", delay: 0.6 },
  { src: "/img-webp/meat.webp", left: "80%", width: "13vw", delay: 0.9 },
];

function PopLetter({
  children,
  className = "",
  by = "letter",
}: {
  children: string;
  className?: string;
  by?: "letter" | "word";
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const letters = ref.current.querySelectorAll("[data-pop]");
    gsap.fromTo(
      letters,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <h2 ref={ref} className={className}>
      {(by === "word" ? children.split(" ") : children.split("")).map((unit, i, arr) => (
        <span key={i} data-pop className="inline-block will-change-transform">
          {unit}
          {by === "word" && i < arr.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </h2>
  );
}

export default function Footer() {
  const { brand, copy } = useSite();
  const footerRef = useRef<HTMLElement>(null);
  const navRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const copyrightRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLSpanElement>(null);
  const ingredientRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    navRefs.current.forEach((el) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        }
      );
    });

    [copyrightRef, taglineRef].forEach((ref) => {
      if (ref.current) {
        gsap.fromTo(
          ref.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 95%",
              once: true,
            },
          }
        );
      }
    });

    ingredientRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: ingredients[i].delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );

      gsap.to(el, {
        y: -20,
        rotation: i % 2 === 0 ? 5 : -5,
        duration: 2 + i * 0.3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: i * 0.2,
      });
    });
  }, []);

  return (
    <footer ref={footerRef} className="h-fit w-full overflow-hidden relative px-[2.5vw] py-[2vw]">
      <div className="relative z-30 flex items-center justify-between gap-[2vw] pb-[1vw] max-md:flex-col max-md:items-center max-md:gap-[4vw] max-md:pb-[6vw]">
        <nav className="flex flex-wrap items-center gap-x-[2vw] gap-y-[.6vw] max-md:gap-x-[5vw] max-md:gap-y-[2vw]">
          {copy.footer.navLinks.map((link, i) => (
            <a
              key={link.label}
              className="text40 uppercase font-mouse-memoirs hover:text-red transition-colors"
              href={link.href}
            >
              <span
                ref={(el) => { navRefs.current[i] = el; }}
                className="inline-block"
                style={{ opacity: 0 }}
              >
                <span className="overflow-hidden relative inline-block group">
                  <span className="block group-hover:-translate-y-full translate-y-0 transition-all duration-300">
                    {link.label}
                  </span>
                  <span
                    className="block absolute inset-0 w-full h-full group-hover:translate-y-0 translate-y-full transition-all duration-300"
                    aria-hidden="true"
                  >
                    {link.label}
                  </span>
                </span>
              </span>
            </a>
          ))}
        </nav>

        <span ref={copyrightRef} className="inline-block" style={{ opacity: 0 }}>
          <p className="text40 max-md:hidden uppercase opacity-80 font-mouse-memoirs">
            © 2026 {brand.legalName} — {copy.footer.copyright}
          </p>
        </span>
      </div>

      <div className="relative z-30 max-md:hidden">
        <div className="h-[2px] w-full bg-black/20" />
      </div>

      <div className="relative z-30 max-md:hidden pt-[1vw] opacity-80 max-md:pt-[4vw]">
        <span ref={taglineRef} className="inline-block" style={{ opacity: 0 }}>
          <p className="text40 uppercase font-mouse-memoirs">
            {copy.footer.tagline}
          </p>
        </span>
      </div>

      <div className="relative mt-16 max-md:mt-10">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0 z-20"
          aria-hidden="true"
        >
          {ingredients.map((item, i) => (
            <img
              key={item.src}
              ref={(el) => { ingredientRefs.current[i] = el; }}
              src={item.src}
              alt=""
              draggable={false}
              style={{
                position: "absolute",
                bottom: 0,
                left: item.left,
                width: item.width,
                opacity: 0,
                userSelect: "none",
                willChange: "transform, opacity",
              }}
            />
          ))}
        </div>

        <PopLetter
          by="word"
          className="relative z-10 mx-auto max-w-[92vw] text-balance text-center font-modak text-[clamp(1.8rem,4.2vw,3.6rem)] uppercase leading-[0.92] text-red"
        >
          {brand.name}
        </PopLetter>

        <div className="relative hidden max-md:block z-30 mt-[10vw]">
          <div className="h-[2px] w-full bg-black/20" />
        </div>

        <div className="relative z-30 pt-[1vw] max-md:pt-[4vw]">
          <p className="text40 uppercase font-mouse-memoirs opacity-80 text-center">
            <span className="hidden max-md:block">
              {copy.footer.tagline}
            </span>
            <span className="md:hidden block">
              © 2026 {brand.legalName} — {copy.footer.copyright}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
