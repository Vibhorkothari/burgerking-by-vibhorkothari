"use client";

import { useCountry } from "@/lib/country";

export default function Price({
  usdCents,
  className,
}: {
  usdCents: number;
  className?: string;
}) {
  const { format } = useCountry();
  return <span className={className}>{format(usdCents)}</span>;
}

export function PriceNote() {
  const { counter } = useCountry();
  return (
    <p className="font-mouse-memoirs text-lg text-mustard-dark">
      Prices for the {counter.city} counter, in {counter.currency}.
    </p>
  );
}
