"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WavyDivider from "./WavyDivider";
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

export default function Experience() {
  const { copy, colors } = useSite();
  const leftStatsRef = useRef<HTMLSpanElement>(null);
  const rightStatsRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    [leftStatsRef, rightStatsRef].forEach((ref) => {
      if (ref.current) {
        gsap.fromTo(
          ref.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    });
  }, []);

  return (
    <div className="relative -mt-8 flex h-fit w-full items-center justify-center bg-red md:-mt-14">
      <WavyDivider fill={colors.beige} />

      <div className="h-fit relative mt-[15vw] max-md:mt-[10vw] flex flex-col items-center justify-center translate-y-[10vw] max-md:translate-y-[5vw] z-10 w-full overflow-hidden pb-[5vw] max-md:pb-[15vw]">
        <div className="absolute w-[14vw] max-md:w-[25vw] h-auto top-[5vw] max-md:top-[30vw] left-[5vw] max-md:-left-[4vw] z-50">
          <Sticker
            src="/img-webp/fries.webp"
            alt="French fries sticker"
            widthVar="100%"
          />
        </div>

        <div className="absolute w-[18vw] max-md:w-[35vw] h-auto top-[20vw] max-md:top-[35vw] right-[2vw] max-md:-right-[6vw] z-50">
          <Sticker
            src="/img-webp/burger.webp"
            alt="Burger sticker"
            widthVar="100%"
          />
        </div>

        <div className="relative z-20 w-full flex flex-col items-center">
          <p className="text-red absolute -rotate-[8deg] max-md:rotate-0 text-stroke-180 text-center top-[5vw] max-md:top-[6vw] left-1/2 -translate-x-1/2 text-[2.8vw] max-md:text-[7vw] font-modak leading-[.9]! z-0 mix-blend-overlay opacity-80">
            {copy.experience.eyebrow}
          </p>

          <PopHeading className="relative z-20 mt-10 w-full max-w-4xl px-4 text-center heading300 uppercase leading-[0.9] text-beige">
            {copy.experience.heading}
          </PopHeading>
        </div>

        <div className="flex items-end justify-between w-full px-0 max-md:px-[4vw] max-md:flex-col max-md:items-center relative max-md:mt-[15vw]">
          <div className="max-md:absolute max-md:bottom-[-15vw] max-md:left-0 z-20 max-md:text-left pl-[2.5vw]">
            <p className="text-beige whitespace-nowrap font-mouse-memoirs uppercase leading-[1.1] text40 max-md:text-[6vw]">
              <span ref={leftStatsRef} className="inline-block" style={{ opacity: 0 }}>
                {copy.experience.statsLeft.split("\n").map((line, i) => (
                  <span key={`${i}-${line}`}>
                    {i > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </span>
            </p>
          </div>

          <div className="h-auto translate-y-[4vw] max-md:translate-y-0 w-[80vw] max-md:w-screen relative z-10">
            <div className="absolute top-[2%] left-[36%] max-md:left-[38.5%] -translate-x-1/2 z-20">
              <div className="w-[7vw] max-md:w-[14vw] mb-[.8vw] max-md:mb-[1.8vw] mx-auto flex items-center justify-center">
                <svg width="100%" viewBox="0 0 182 80" fill="none">
                  <path
                    d="M7.2666 74.5742C7.2666 74.5742 45.7896 11.0167 85.7666 8.57418C128.957 5.93536 174.767 74.5742 174.767 74.5742"
                    stroke="white"
                    strokeWidth="17"
                  />
                </svg>
              </div>
              <div
                className="mx-auto flex h-[clamp(3.5rem,9vw,7rem)] w-[clamp(2.5rem,6vw,4.75rem)] items-center justify-center overflow-hidden rounded-[50%/60%] bg-white"
              >
                <div
                  className="relative bg-white rounded-[50%/60%]"
                  style={{ width: "70%", height: "75%" }}
                >
                  <div
                    className="absolute"
                    style={{
                      top: "50%",
                      left: "50%",
                      width: "100%",
                      height: "auto",
                      transform: "translate(-50%,-50%)",
                    }}
                  >
                    <div
                      className="h-[clamp(1.1rem,3vw,2.1rem)] w-[clamp(0.85rem,2.2vw,1.6rem)] rounded-[50%/55%] bg-black"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-[2%] right-[36%] max-md:right-[38.5%] translate-x-1/2 z-20">
              <div className="w-[7vw] scale-x-[-1] max-md:w-[14vw] mb-[.8vw] max-md:mb-[1.8vw] mx-auto flex items-center justify-center">
                <svg width="100%" viewBox="0 0 182 80" fill="none">
                  <path
                    d="M7.2666 74.5742C7.2666 74.5742 45.7896 11.0167 85.7666 8.57418C128.957 5.93536 174.767 74.5742 174.767 74.5742"
                    stroke="white"
                    strokeWidth="17"
                  />
                </svg>
              </div>
              <div
                className="mx-auto flex h-[clamp(3.5rem,9vw,7rem)] w-[clamp(2.5rem,6vw,4.75rem)] items-center justify-center overflow-hidden rounded-[50%/60%] bg-white"
              >
                <div
                  className="relative bg-white rounded-[50%/60%]"
                  style={{ width: "70%", height: "75%" }}
                >
                  <div
                    className="absolute"
                    style={{
                      top: "50%",
                      left: "50%",
                      width: "100%",
                      height: "auto",
                      transform: "translate(-50%,-50%)",
                    }}
                  >
                    <div
                      className="h-[clamp(1.1rem,3vw,2.1rem)] w-[clamp(0.85rem,2.2vw,1.6rem)] rounded-[50%/55%] bg-black"
                    />
                  </div>
                </div>
              </div>
            </div>

            <Image
              alt={copy.experience.mascotAlt}
              width={1000}
              height={1000}
              className="h-full w-full object-contain relative z-10"
              src="/img-webp/burgerwithhands.webp"
            />

            <p className="text-mustard-dark absolute rotate-[15deg] text-stroke-180 w-[10vw] max-md:w-[22vw] text-center bottom-[10vw] max-md:bottom-[10vw] right-[10vw] max-md:right-[8vw] text-[2.8vw] max-md:text-[6vw] font-modak leading-[.9]! z-30">
              {copy.experience.flavorSticker}
            </p>
          </div>

          <div className="max-md:absolute max-md:bottom-[-15vw] max-md:right-0 z-20 max-md:text-right pr-[2.5vw]">
            <p className="text-beige font-mouse-memoirs uppercase leading-[1.1] text-right text40 max-md:text-[6vw] whitespace-nowrap">
              <span ref={rightStatsRef} className="inline-block" style={{ opacity: 0 }}>
                {copy.experience.statsRight.split("\n").map((line, i) => (
                  <span key={`${i}-${line}`}>
                    {i > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
