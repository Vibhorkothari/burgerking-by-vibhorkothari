"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { getLoadingBurgerHtml } from "@/config";
import { useSite } from "./SiteProvider";

export default function LoadingScreen() {
  const site = useSite();
  const { brand, colors } = site;
  const burgerHtml = getLoadingBurgerHtml(site);
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const burgerMountRef = useRef<HTMLDivElement>(null);
  const layer1 = useRef<SVGPathElement>(null);
  const layer2 = useRef<SVGPathElement>(null);
  const layer3 = useRef<SVGPathElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const stackRoot = burgerMountRef.current?.firstElementChild as HTMLElement | null;

    const sparkleWrap = stackRoot?.firstElementChild as HTMLElement | null;
    const sparkles = sparkleWrap
      ? (Array.from(sparkleWrap.children) as HTMLElement[])
      : [];

    const layerEls = stackRoot
      ? (Array.from(stackRoot.children).slice(1) as HTMLElement[]).filter((el) =>
          el.querySelector("svg")
        )
      : [];

    layerEls.sort((a, b) => {
      const za = parseInt(a.style.zIndex || "0", 10);
      const zb = parseInt(b.style.zIndex || "0", 10);
      return za - zb;
    });

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        setDone(true);
      },
    });

    tl.to(progressRef.current, {
      width: "100%",
      duration: 2,
      ease: "power2.inOut",
    });

    tl.fromTo(
      sparkles,
      { opacity: 0, scale: 0 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.35,
        stagger: { each: 0.04, from: "random" },
        ease: "back.out(2)",
      },
      0
    );

    tl.fromTo(
      layerEls,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: "power3.out",
      },
      0.15
    );

    if (stackRoot) {
      tl.to(
        stackRoot,
        {
          scale: 1.06,
          y: -12,
          duration: 0.35,
          ease: "power2.out",
          yoyo: true,
          repeat: 2,
        },
        0.4
      );
    }

    const exitPath = "M -1 -1 L 101 -1 L 101 -1 Q 50 -1 -1 -1 Z";

    tl.to(layer3.current, {
      attr: { d: exitPath },
      duration: 0.5,
      ease: "power3.inOut",
    });
    tl.to(
      layer2.current,
      {
        attr: { d: exitPath },
        duration: 0.5,
        ease: "power3.inOut",
      },
      "-=0.35"
    );
    tl.to(
      layer1.current,
      {
        attr: { d: exitPath },
        duration: 0.5,
        ease: "power3.inOut",
      },
      "-=0.35"
    );

    tl.to(
      overlayRef.current,
      {
        opacity: 0,
        duration: 0.3,
        pointerEvents: "none",
      },
      "-=0.2"
    );

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 h-dvh w-full flex flex-col items-center justify-center overflow-hidden"
      style={{ zIndex: 99999 }}
      role="dialog"
      aria-modal="true"
      aria-label="Page loading"
    >
      <div
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
        aria-hidden
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            ref={layer1}
            fill={colors.loadingCurtain[0]}
            d="M -1 -1 L 101 -1 L 101 101 Q 50 101 -1 101 Z"
          />
        </svg>
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            ref={layer2}
            fill={colors.loadingCurtain[1]}
            d="M -1 -1 L 101 -1 L 101 101 Q 50 101 -1 101 Z"
          />
        </svg>
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            ref={layer3}
            fill={colors.loadingCurtain[2]}
            d="M -1 -1 L 101 -1 L 101 101 Q 50 101 -1 101 Z"
          />
        </svg>
      </div>

      <div
        ref={burgerMountRef}
        className="relative z-20 flex flex-col items-center"
        dangerouslySetInnerHTML={{ __html: burgerHtml }}
      />

      <div className="flex absolute bottom-[4vw] max-md:bottom-[20vw] flex-col items-center mt-[6vw] md:mt-[10vw] z-20 w-full px-6">
        <div
          className="font-mouse-memoirs text60 text-white/90 tracking-wider uppercase mt-[3vw] md:mt-[1.5vw] text-center min-h-[1.5em]"
          aria-live="polite"
        >
          {brand.loadingLine}
        </div>
      </div>

      <div
        className="w-full loader-bar absolute bottom-0 left-0 h-[2vw] md:h-[1vw] bg-white/15 overflow-hidden mt-[2vw] md:mt-[1vw]"
        role="progressbar"
        aria-label="Loading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
      >
        <div
          ref={progressRef}
          className="h-full bg-mustard loader-bar-fill"
          style={{ width: "0%" }}
        />
      </div>
    </div>
  );
}
