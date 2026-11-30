"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WavyDivider from "./WavyDivider";
import BlobButton from "./BlobButton";
import Sticker from "./Sticker";
import { useSite } from "./SiteProvider";

gsap.registerPlugin(ScrollTrigger);

function PopHeading({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const words = ref.current.querySelectorAll("[data-pop]");
    gsap.fromTo(
      words,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          once: true,
        },
      }
    );
  }, []);

  const parts = children.split("\n");

  return (
    <h2 ref={ref} className={className}>
      {parts.map((line, li) => (
        <span key={li}>
          {line.split(" ").map((word, wi) => (
            <span key={wi}>
              <span data-pop className="inline-block will-change-transform">
                {word}
              </span>
              {wi < line.split(" ").length - 1 && " "}
            </span>
          ))}
          {li < parts.length - 1 && <br />}
        </span>
      ))}
    </h2>
  );
}

export default function CTASection() {
  const { copy, colors, assets } = useSite();
  const descRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (descRef.current) {
      gsap.fromTo(
        descRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: descRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="cta"
      className="h-fit w-full pt-[18vw] max-md:pt-[12vw] overflow-clip relative bg-beige"
    >
      <WavyDivider fill={colors.orange} />

      <div className="h-screen my-[8vw] mt-0 flex items-center justify-center w-full relative max-md:my-[2vw] max-md:mt-0 max-md:h-fit max-md:flex-col max-md:gap-0 max-md:px-[2vw]">
        <div className="absolute z-[222] bottom-[1vw] max-md:bottom-[65vw] max-md:left-[2vw] -rotate-45 left-1/2 -translate-x-1/2 w-[35vw] h-auto max-md:w-[70vw] object-contain max-md:mb-[4vw]">
          <Sticker
            src="/img/burger-boy.png"
            alt="Happy burger character"
            widthVar="100%"
          />
        </div>

        <div className="w-[60vw] flex items-start gap-[2vw] justify-center flex-col h-full max-md:w-full max-md:gap-[4vw] max-md:items-center max-md:h-fit">
          <p className="text-red -rotate-[7deg] ml-[.5vw] uppercase text-stroke-180 font-modak leading-[.9]! text60 max-md:rotate-0 max-md:ml-0 max-md:text-center">
            {copy.cta.eyebrow}
          </p>

          <PopHeading className="text-center text-red text-stroke-180 heading300 uppercase leading-[0.9] md:text-left">
            {copy.cta.heading}
          </PopHeading>

          <span ref={descRef} className="inline-block" style={{ opacity: 0 }}>
            <p className="text40 w-[30vw] font-mouse-memoirs leading-[1.1] max-md:w-full max-md:text-[4vw] max-md:text-center">
              {copy.cta.body}
            </p>
          </span>

          <div className="max-md:w-full max-md:flex max-md:justify-center">
            <BlobButton href={copy.nav.burgersCtaHref}>{copy.cta.orderCta}</BlobButton>
          </div>
        </div>

        <div className="w-[45vw] rounded-[2vw] overflow-hidden h-[60vw] max-md:w-full max-md:h-[40vh] max-md:min-h-[40vw] max-md:rounded-[4vw]">
          <Image
            alt={copy.cta.imageAlt}
            width={1000}
            height={1000}
            className="h-full w-full object-cover"
            src={assets.ctaImage}
          />
        </div>
      </div>
    </section>
  );
}
