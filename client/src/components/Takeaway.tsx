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
  const descRef = useRef<HTMLParagraphElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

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
        className="relative hidden w-full overflow-hidden bg-mustard md:block"
      >
        <WavyDivider fill={colors.beige} />

        <div className="pointer-events-none absolute right-6 top-8 w-28 opacity-80">
          <Image
            alt=""
            width={400}
            height={400}
            className="h-auto w-full object-contain"
            src="/img/plane.png"
          />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-8 pb-20 pt-28">
          <div className="max-w-3xl space-y-3">
            <p className="font-modak text-2xl uppercase leading-none text-mustard-dark">
              {copy.takeaway.desktopEyebrow}
            </p>
            <h2 className="font-modak text-[clamp(2.5rem,4.5vw,4.5rem)] uppercase leading-[0.9] text-white">
              {copy.takeaway.desktopTitle}
            </h2>
            <p ref={descRef} className="max-w-xl font-mouse-memoirs text-xl leading-snug text-dark-red">
              {copy.takeaway.desktopBody}
            </p>
          </div>

          <ul className="grid grid-cols-5 gap-4">
            {cities.map((city, i) => (
              <li
                key={city.name}
                ref={(el) => { cardRefs.current[i] = el; }}
                className="flex flex-col gap-3"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-white/50 shadow-md">
                  <Image
                    alt={`${brand.name} — ${city.name}`}
                    width={600}
                    height={750}
                    className="h-full w-full object-cover"
                    src={city.img}
                  />
                </div>
                <p className="font-modak text-xl uppercase leading-none text-red">{city.name}</p>
                <p className="font-mouse-memoirs text-base leading-snug text-dark-red/85">
                  {city.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mobile */}
      <section
        id="map-mobile"
        className="relative hidden w-full overflow-hidden bg-mustard max-md:block"
      >
        <WavyDivider fill={colors.beige} />

        <div className="relative z-10 space-y-4 px-5 pt-24">
          <h2 className="heading300 w-full px-4 text-center uppercase leading-[0.9] text-white text-stroke-180-mustard">
            {copy.takeaway.mobileTitle}
          </h2>
          <p className="text40 mx-auto text-center w-[65%] text-black font-mouse-memoirs leading-[1.1]">
            {copy.takeaway.mobileBody}
          </p>
        </div>

        <div className="relative mt-12 flex flex-col items-center gap-16 pb-16">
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
