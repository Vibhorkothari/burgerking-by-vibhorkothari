"use client";

/* eslint-disable @next/next/no-img-element -- SVG filter peel effect needs native <img> */
import { useId } from "react";

type StickerProps = {
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  widthVar?: string;
};

export default function Sticker({
  src,
  alt = "",
  className = "",
  style,
  widthVar = "100%",
}: StickerProps) {
  const rawId = useId().replace(/:/g, "");
  const pointLight = `pointLight-${rawId}`;
  const pointLightFlipped = `pointLightFlipped-${rawId}`;
  const dropShadow = `dropShadow-${rawId}`;
  const expandAndFill = `expandAndFill-${rawId}`;

  return (
    <div
      className={className}
      style={{
        ...style,
        ["--sticker-rotate" as string]: "30deg",
        ["--sticker-p" as string]: "20%",
        ["--sticker-width" as string]: widthVar,
      }}
    >
      <svg width="0" height="0" aria-hidden className="absolute">
        <defs>
          <filter id={pointLight} colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="1" result="blur" />
            <feSpecularLighting
              result="spec"
              in="blur"
              specularExponent="100"
              specularConstant="0.1"
              lightingColor="white"
            >
              <fePointLight x="100" y="100" z="300" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceGraphic" result="lit" />
            <feComposite in="lit" in2="SourceAlpha" operator="in" />
          </filter>
          <filter id={pointLightFlipped} colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feSpecularLighting
              result="spec"
              in="blur"
              specularExponent="100"
              specularConstant="0.7"
              lightingColor="white"
            >
              <fePointLight x="100" y="100" z="300" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceGraphic" result="lit" />
            <feComposite in="lit" in2="SourceAlpha" operator="in" />
          </filter>
          <filter id={dropShadow} colorInterpolationFilters="sRGB">
            <feDropShadow
              dx="2"
              dy="4"
              stdDeviation="1.8"
              floodColor="black"
              floodOpacity="0.6"
            />
          </filter>
          <filter id={expandAndFill} colorInterpolationFilters="sRGB">
            <feOffset dx="0" dy="0" in="SourceAlpha" result="shape" />
            <feFlood floodColor="rgb(179,179,179)" result="flood" />
            <feComposite operator="in" in="flood" in2="shape" />
          </filter>
        </defs>
      </svg>
      <div className="sticker-container drop-shadow-xl">
        <div
          className="sticker-main"
          style={{ filter: `url(#${dropShadow})` }}
        >
          <div
            className="sticker-lighting"
            style={{ filter: `url(#${pointLight})` }}
          >
            <img
              src={src}
              alt={alt}
              draggable={false}
              className="sticker-image h-auto max-w-none select-none"
            />
          </div>
        </div>
        <div className="flap">
          <div
            className="flap-lighting"
            style={{ filter: `url(#${pointLightFlipped})` }}
          >
            <img
              src={src}
              alt=""
              draggable={false}
              className="flap-image h-auto max-w-none select-none"
              style={{ filter: `url(#${expandAndFill})` }}
              aria-hidden
            />
          </div>
        </div>
      </div>
    </div>
  );
}
