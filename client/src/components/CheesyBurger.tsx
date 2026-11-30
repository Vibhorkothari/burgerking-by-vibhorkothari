import Image from "next/image";
import { getSiteConfig } from "@/config";
import WavyDivider from "./WavyDivider";

export default function CheesyBurger() {
  const { assets, colors, brand } = getSiteConfig();
  return (
    <div className="relative h-[68vh] min-h-[420px] w-full max-md:h-[52vh] max-md:min-h-[280px]">
      <WavyDivider fill={colors.red} />
      <WavyDivider fill={colors.beige} flip className="max-md:!bottom-[-7vw]" />
      <Image
        alt={`Cheese pull hero shot — ${brand.name}`}
        width={1000}
        height={1000}
        className="h-full w-full object-cover"
        src={assets.cheesyBurger}
      />
    </div>
  );
}
