"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlobButton from "./BlobButton";
import { useSite } from "./SiteProvider";

gsap.registerPlugin(ScrollTrigger);

function PopText({
  children,
  className = "",
  as: Tag = "span",
  play = "scroll",
}: {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "p" | "span";
  play?: "now" | "scroll";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const words = ref.current.querySelectorAll("[data-pop]");
    gsap.fromTo(
      words,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.05,
        delay: play === "now" ? 0.05 : 0,
        ease: "power3.out",
        scrollTrigger:
          play === "scroll"
            ? {
                trigger: ref.current,
                start: "top 90%",
                once: true,
              }
            : undefined,
      }
    );
  }, [play]);

  const words = children.split(/(\s+|\n)/);

  return (
    <Tag ref={ref as React.RefObject<HTMLElement & HTMLHeadingElement & HTMLParagraphElement>} className={className}>
      {words.map((word, i) =>
        word === "\n" ? (
          <br key={i} />
        ) : word.match(/^\s+$/) ? (
          <span key={i}> </span>
        ) : (
          <span key={i} data-pop className="inline-block will-change-transform">
            {word}
          </span>
        )
      )}
    </Tag>
  );
}

export default function Hero() {
  const { brand, copy, assets } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLSpanElement>(null);
  const rightTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (burgerRef.current) {
      gsap.fromTo(
        burgerRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          delay: 0.15,
          ease: "back.out(1.4)",
        }
      );
    }
    [leftTextRef, rightTextRef].forEach((ref) => {
      if (ref.current) {
        gsap.fromTo(
          ref.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: 0.25,
            ease: "power2.out",
          }
        );
      }
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex w-full flex-col items-center px-5 pb-16 pt-28 sm:px-8 md:pb-20 md:pt-32"
    >
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
        <div className="mb-4 flex items-center justify-center gap-8 text-mustard-dark sm:gap-14">
          <PopText
            play="now"
            as="p"
            className="text-center font-modak text-[clamp(0.85rem,1.5vw,1.25rem)] uppercase leading-[0.9]"
          >
            {copy.hero.badgeTL}
          </PopText>
          <PopText
            play="now"
            as="p"
            className="text-center font-modak text-[clamp(0.85rem,1.5vw,1.25rem)] uppercase leading-[0.9]"
          >
            {copy.hero.badgeBR}
          </PopText>
        </div>

        <PopText
          play="now"
          as="h1"
          className="w-full min-w-0 max-w-[92vw] px-2 text-center font-modak text-[clamp(1.65rem,4.3vw,4rem)] uppercase leading-[0.88] text-red"
        >
          {brand.mark}
        </PopText>
        <p className="mt-3 font-mouse-memoirs text-[clamp(0.8rem,1.5vw,1.2rem)] uppercase tracking-[0.28em] text-mustard-dark">
          {copy.hero.title}
        </p>
        <div className="mt-6">
          <BlobButton href={copy.nav.burgersCtaHref}>{copy.about.orderCta}</BlobButton>
        </div>
      </div>

      <div
        ref={burgerRef}
        className="relative z-20 mt-2 w-[min(78vw,460px)]"
        style={{ opacity: 0 }}
      >
        <div
          aria-hidden
          className="absolute left-1/2 top-[18%] -z-10 aspect-square w-[78%] -translate-x-1/2 rounded-full bg-mustard/80"
        />
        <Image
          alt={copy.hero.imageAlt}
          width={1000}
          height={1000}
          className="h-auto w-full object-contain"
          src={assets.heroBurger}
          priority
        />
      </div>

      <div className="relative z-20 mt-6 grid w-full max-w-5xl gap-6 md:grid-cols-2 md:gap-16">
        <p className="text40 text-center font-mouse-memoirs leading-snug md:text-left">
          <span ref={leftTextRef} className="inline-block">
            {copy.hero.bottomLeft}
          </span>
        </p>
        <p className="text40 text-center font-mouse-memoirs leading-snug md:text-right">
          <span ref={rightTextRef} className="inline-block">
            {copy.hero.bottomRight}
          </span>
        </p>
      </div>
    </section>
  );
}
