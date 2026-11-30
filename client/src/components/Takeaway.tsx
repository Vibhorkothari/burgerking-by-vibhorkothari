"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WavyDivider from "./WavyDivider";
import { useSite } from "./SiteProvider";

gsap.registerPlugin(ScrollTrigger);

export default function Takeaway() {
  const { copy, colors, brand } = useSite();
  const cities = copy.takeaway.cities;
  const descRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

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

    cardRefs.current.forEach((el) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        }
      );
    });
  }, []);

  return (
    <>
      {/* Desktop */}
      <section
        id="map-desktop"
        className="h-fit max-md:hidden overflow-hidden w-full bg-mustard relative"
      >
        <WavyDivider fill={colors.beige} />

        <div
          className="pointer-events-none absolute left-0 top-0 w-[15vw]"
          style={{ zIndex: 2 }}
        >
          <Image
            alt="Paper airplane"
            width={1000}
            height={1000}
            className="h-full w-full object-contain"
            src="/img/plane.png"
          />
        </div>

        <div className="relative h-[163vw] w-full">
          <div className="absolute top-0 left-0 h-full w-full">
            <svg
              className="h-full w-full object-cover"
              width="1728"
              height="2176"
              viewBox="0 0 1728 2176"
              fill="none"
            >
              <path
                d="M500 -139C557 -139 1550.43 364.378 1610.6 653.93C1745.6 1303.59 -160.566 551.165 -11.7069 1197.36C117.259 1757.21 1470.1 925.826 1474.12 1502.33C1478.15 2080.14 63.7084 1375.34 -11.707 1896.78C-107.419 2558.55 1928.5 2042.5 1928.5 2042.5"
                stroke={colors.mustardDark}
                strokeOpacity="0.5"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="42 42"
              />
            </svg>
          </div>

          <div className="space-y-[2vw] mt-[20vw] relative z-10">
            <p className="text-mustard-dark -rotate-[7deg] ml-[1vw] -translate-y-[6vw] uppercase text-stroke-180 text-[2.8vw] font-modak leading-[.9]!">
              {copy.takeaway.desktopEyebrow}
            </p>
            <h2 className="heading300 w-full max-w-4xl leading-[0.9] text-white text-stroke-180-mustard">
              {copy.takeaway.desktopTitle}
            </h2>
            <span ref={descRef} className="inline-block" style={{ opacity: 0 }}>
              <p className="text40 w-[30vw] ml-[1vw] text-black font-mouse-memoirs leading-[1.1]">
                {copy.takeaway.desktopBody}
              </p>
            </span>
          </div>

          {cities.map((city, i) => (
            <div
              key={city.name}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`absolute ${city.position} space-y-[1.5vw] z-[200] ${city.align} flex flex-col`}
              style={{ cursor: "pointer", willChange: "transform" }}
            >
              <p
                className={`text-red ${city.rotate} ${city.textAlign} uppercase text-stroke-small text40 font-modak leading-[.9]!`}
              >
                {city.name}
              </p>
              <div className="w-[14vw] rounded-[1vw] overflow-hidden h-[17vw]">
                <Image
                  alt={`${brand.name} takeaway mood — ${city.name}`}
                  width={1000}
                  height={1000}
                  className="h-full w-full object-cover"
                  src={city.img}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mobile */}
      <section
        id="map-mobile"
        className="h-fit hidden space-y-[5vw] max-md:block relative min-h-screen w-full bg-mustard overflow-hidden"
      >
        <WavyDivider fill={colors.beige} />

        <div className="space-y-[4vw] mt-[30vw] relative z-10">
          <h2 className="heading300 w-full px-4 text-center uppercase leading-[0.9] text-white text-stroke-180-mustard">
            {copy.takeaway.mobileTitle}
          </h2>
          <p className="text40 mx-auto text-center w-[65%] text-black font-mouse-memoirs leading-[1.1]">
            {copy.takeaway.mobileBody}
          </p>
        </div>

        <div className="flex flex-col relative gap-[50vw] items-center mt-[25vw] pb-[10vw]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[83%] w-[2vw] flex items-center pointer-events-none z-0">
            <svg
              width="6"
              height="100%"
              viewBox="0 0 6 1000"
              className="h-full w-full"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M3 0 L3 1000"
                stroke={colors.mustardDark}
                strokeOpacity="0.7"
                strokeWidth="4"
                strokeDasharray="10 14"
              />
            </svg>
          </div>

          {cities.map((city) => (
            <div
              key={city.name}
              className="flex flex-col items-center space-y-[3vw] w-fit relative z-10"
            >
              <p className="uppercase text-stroke-small text-[7vw] font-modak leading-snug">
                {city.name}
              </p>
              <div className="w-[60vw] rounded-[5vw] overflow-hidden h-auto mx-auto bg-white/70 shadow-lg">
                <Image
                  alt={`${city.name} takeaway`}
                  width={900}
                  height={450}
                  className="h-full w-full object-cover"
                  src={city.img}
                />
              </div>
              <p className="text-[5vw] w-[70%] text-black uppercase font-mouse-memoirs leading-[1.1] text-center px-[6vw]">
                {city.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
