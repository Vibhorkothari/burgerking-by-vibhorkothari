export default function WavyDivider({
  fill = "#f0fdfa",
  flip = false,
  className = "",
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  const posClass = flip
    ? "bottom-[-0.5vw] max-md:bottom-0"
    : "top-0";

  const d = flip
    ? "M1536,300 H-1 V135 S184.32,235 460.8,145 S860.16,195 1121.28,163 S1413.12,195 1536,195 V300"
    : "M1536,0 H-1 V135 S184.32,65 460.8,155 S860.16,105 1121.28,137 S1413.12,105 1536,105 V0";

  return (
    <div
      className={`z-[99] w-full absolute left-0 right-0 overflow-x-clip ${posClass} ${className}`}
    >
      <svg
        className="jelly pointer-events-none block w-full max-w-[100vw] h-[300px] max-md:h-auto"
        width="100%"
        viewBox="0 0 1536 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={d} fill={fill} />
      </svg>
    </div>
  );
}
