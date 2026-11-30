"use client";

import { useRef } from "react";
import { useSite } from "./SiteProvider";

export default function BlobButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const { colors } = useSite();
  const { red, blobHover } = colors;

  return (
    <a
      href={href}
      data-cursor-hide
      className={`relative w-fit mx-auto border-none bg-transparent p-0 block cursor-pointer outline-none select-none group ${className}`}
      onMouseEnter={() => {
        if (pathRef.current) pathRef.current.style.fill = blobHover;
      }}
      onMouseLeave={() => {
        if (pathRef.current) pathRef.current.style.fill = red;
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        viewBox="-10 -10 602 475"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      >
        <path
          ref={pathRef}
          stroke="#ffffff"
          strokeWidth="10"
          fill={red}
          d="M310.777 0.20434C424.154 2.91791 540.733 50.9739 574.176 159.34C606.479 264.014 533.962 365.999 442.064 425.623C364.995 475.626 270.863 455.893 193.524 406.309C93.8313 342.395 -27.3608 259.503 5.48889 145.729C40.0621 25.9857 186.179 -2.77783 310.777 0.20434Z"
          className="transition-[fill] duration-200"
        />
      </svg>
      <span className="relative z-10 text-white font-bold text40 uppercase inline-block px-[4vw] py-[1.5vw] max-md:px-[10vw] max-md:py-[4vw]">
        {children}
      </span>
    </a>
  );
}
