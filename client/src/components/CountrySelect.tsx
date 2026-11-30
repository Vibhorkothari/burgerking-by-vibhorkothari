"use client";

import { useCountry } from "@/lib/country";

export default function CountrySelect({ className = "" }: { className?: string }) {
  const { city, setCity, countries } = useCountry();

  return (
    <label className={`inline-flex items-center ${className}`}>
      <span className="sr-only">Prices for</span>
      <select
        value={city}
        onChange={(event) => setCity(event.target.value)}
        className="max-w-[9.5rem] cursor-pointer rounded-full border border-black/15 bg-white px-3 py-2 font-mouse-memoirs text-[clamp(0.75rem,1.1vw,1rem)] uppercase tracking-wide text-dark-red outline-none focus:ring-2 focus:ring-red/30"
      >
        {countries.map((counter) => (
          <option key={counter.city} value={counter.city}>
            {counter.city} · {counter.symbol}
          </option>
        ))}
      </select>
    </label>
  );
}
