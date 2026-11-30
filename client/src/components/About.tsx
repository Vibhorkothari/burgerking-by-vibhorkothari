"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
          start: "top 85%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <h2 ref={ref} className={className}>
      {children.split(" ").map((word, i) => (
        <span key={i}>
          <span data-pop className="inline-block will-change-transform">
            {word}
          </span>
          {i < children.split(" ").length - 1 && " "}
        </span>
      ))}
    </h2>
  );
}

export default function About() {
  const { copy } = useSite();
  const descRef = useRef<HTMLSpanElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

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
    if (imagesRef.current) {
      const items = imagesRef.current.querySelectorAll(".media-item");
      gsap.fromTo(
        items,
        { opacity: 0, y: 60, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: imagesRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="about"
      className="h-fit overflow-clip relative z-[100] text-center space-y-[2vw] w-full max-md:space-y-[6vw] py-[6vw]"
    >
      <div className="space-y-[1vw] relative max-md:space-y-[6vw]">
        <p className="text-red z-[100] max-md:rotate-0 relative top-[-1vw] max-md:top-0 -rotate-[5deg] text-stroke-180 w-full text-center mx-auto text-[2.8vw] font-modak leading-[.9]! max-md:text-[8vw]">
          {copy.about.eyebrow}
        </p>

        <PopHeading className="mx-auto w-full max-w-4xl px-4 text-center heading300 uppercase leading-[0.9] text-red">
          {copy.about.heading}
        </PopHeading>

        <p className="text-black text40 w-[45%] mt-[2vw] leading-[1.1] mx-auto max-md:w-[90%] font-mouse-memoirs">
          <span ref={descRef} className="inline-block" style={{ opacity: 0 }}>
            {copy.about.body}
          </span>
        </p>
      </div>

      <div className="mx-auto mt-[2vw] mb-[4vw] w-full max-md:mt-[6vw] max-md:mb-[8vw]">
        <BlobButton href={copy.nav.burgersCtaHref}>{copy.about.orderCta}</BlobButton>
      </div>

      <div className="relative grid h-fit w-full place-items-center px-[10vw] pb-[6vw] max-md:px-[4vw] max-md:pb-[12vw]">
        <div className="absolute w-[15vw] max-md:w-[25vw] h-auto top-[-13vw] max-md:top-[-30vw] left-[5vw] max-md:-left-[4vw] z-50">
          <Sticker
            src="/img/burgerselfie.png"
            alt="Burger selfie sticker"
            widthVar="100%"
          />
        </div>

        <div
          ref={imagesRef}
          className="grid grid-cols-3 gap-[1vw] justify-center mx-auto max-w-[70vw] max-md:flex max-md:flex-row max-md:flex-nowrap max-md:items-end max-md:justify-center max-md:gap-[2vw] max-md:w-full max-md:pt-[4vw] max-md:pb-[2vw]"
        >
          <div className="media-item h-[25vw] w-[20vw] rounded-[4%] overflow-hidden max-md:origin-bottom max-md:w-[35vw] max-md:h-[38vw] max-md:shrink-0 md:rotate-[5deg] max-md:-rotate-12 max-md:translate-y-[3vw]">
            <Image
              alt={copy.about.imageAlts[0]}
              width={1000}
              height={1000}
              className="h-full w-full object-cover"
              src="/img-webp/about-1.webp"
            />
          </div>
          <div className="media-item h-[25vw] w-[20vw] rounded-[4%] overflow-hidden max-md:origin-bottom max-md:w-[35vw] max-md:h-[38vw] max-md:shrink-0 md:rotate-[-5deg] max-md:-translate-y-[6vw] max-md:z-10">
            <Image
              alt={copy.about.imageAlts[1]}
              width={1000}
              height={1000}
              className="h-full w-full object-cover"
              src="/img-webp/about-2.webp"
            />
          </div>
          <div className="media-item h-[25vw] w-[20vw] rounded-[4%] overflow-hidden max-md:origin-bottom max-md:w-[35vw] max-md:h-[38vw] max-md:shrink-0 md:rotate-[8deg] max-md:rotate-12 max-md:translate-y-[3vw]">
            <Image
              alt={copy.about.imageAlts[2]}
              width={1000}
              height={1000}
              className="h-full w-full object-cover"
              src="/img-webp/about-3.webp"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
