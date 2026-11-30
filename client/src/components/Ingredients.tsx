"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSite } from "./SiteProvider";

gsap.registerPlugin(ScrollTrigger);

export default function Ingredients() {
  const { copy } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const tomato = useRef<HTMLDivElement>(null);
  const cheese = useRef<HTMLDivElement>(null);
  const meat = useRef<HTMLDivElement>(null);
  const lettuce = useRef<HTMLDivElement>(null);
  const headingRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const ingredients = [
      { el: tomato.current, speed: -80 },
      { el: cheese.current, speed: -50 },
      { el: meat.current, speed: -100 },
      { el: lettuce.current, speed: -60 },
    ];

    ingredients.forEach(({ el, speed }) => {
      if (!el) return;
      gsap.to(el, {
        y: speed,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    headingRefs.current.forEach((el) => {
      if (!el) return;
      const inner = el.querySelector("span");
      if (inner) {
        gsap.fromTo(
          inner,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ingredients"
      className="h-fit max-md:h-fit max-md:py-[14vw] w-full px-[2.5vw] relative"
    >
      <div className="h-fit pt-[2vw] relative z-[100] space-y-[3vw] w-full max-md:space-y-[6vw]">
        <p className="text-red -rotate-[7deg] max-md:rotate-0 mx-auto uppercase text-stroke-180 text-center text-[2.8vw] max-md:text-[8vw] font-modak leading-[.9]!">
          {copy.ingredients.eyebrow}
        </p>

        <div className="max-md:mt-[10vw] flex flex-col gap-[1vw] w-full items-center justify-center">
          {copy.ingredients.headings.map((text, i) => (
            <p
              key={text}
              ref={(el) => { headingRefs.current[i] = el; }}
              className="heading300 mx-auto w-full max-w-3xl px-4 text-center uppercase leading-[0.9] text-red"
            >
              <span className="inline-block" style={{ opacity: 0 }}>
                {text}
              </span>
            </p>
          ))}
        </div>

        <div
          ref={tomato}
          className="w-[18vw] max-md:w-[26vw] h-auto absolute right-[15vw] max-md:right-[5vw] top-[18vw] max-md:top-[25vw] z-10"
          style={{ willChange: "transform" }}
        >
          <Image
            alt="Fresh organic tomato slice"
            width={1000}
            height={1000}
            className="h-full w-full object-contain"
            src="/img-webp/tomato.webp"
          />
        </div>

        <div
          ref={cheese}
          className="w-[23vw] max-md:w-[32vw] h-auto absolute left-[14vw] max-md:left-[5vw] top-[37vw] max-md:top-[65vw] z-20"
          style={{ willChange: "transform" }}
        >
          <Image
            alt="Premium cheddar cheese slice"
            width={1000}
            height={1000}
            className="h-full w-full object-contain"
            src="/img-webp/cheese.webp"
          />
        </div>

        <div
          ref={meat}
          className="w-[20vw] max-md:w-[28vw] h-auto absolute right-[16vw] max-md:right-[5vw] bottom-[-4vw] max-md:bottom-[-10vw] z-30"
          style={{ willChange: "transform" }}
        >
          <Image
            alt="Smashed artisan beef patty"
            width={1000}
            height={1000}
            className="h-full w-full object-contain"
            src="/img-webp/meat.webp"
          />
        </div>

        <div
          ref={lettuce}
          className="w-[24vw] max-md:w-[36vw] h-auto absolute left-[15vw] max-md:left-[5vw] top-[5vw] max-md:top-[20vw] z-40"
          style={{ willChange: "transform" }}
        >
          <Image
            alt="Crispy garden lettuce leaf"
            width={1000}
            height={1000}
            className="h-full w-full object-contain"
            src="/img-webp/lettuce.webp"
          />
        </div>
      </div>
    </section>
  );
}
