"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useSite } from "./SiteProvider";

export default function CustomCursor() {
  const { brand } = useSite();
  const wrapRef = useRef<HTMLDivElement>(null);
  const quickX = useRef<((v: number) => void) | null>(null);
  const quickY = useRef<((v: number) => void) | null>(null);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduce || !wrapRef.current) return;

    document.documentElement.classList.add("hob-cursor-on");

    const el = wrapRef.current;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    quickX.current = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    quickY.current = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const hide = target?.closest?.("[data-cursor-hide]") != null;
      gsap.to(el, { opacity: hide ? 0 : 1, duration: 0.2 });
      quickX.current?.(e.clientX);
      quickY.current?.(e.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.classList.remove("hob-cursor-on");
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed left-0 top-0 z-[100000] hidden mix-blend-difference md:block opacity-0"
      aria-hidden
    >
      <span className="font-mouse-memoirs text-sm uppercase tracking-[0.35em] text-white whitespace-nowrap">
        {brand.cursorHint}
      </span>
    </div>
  );
}
