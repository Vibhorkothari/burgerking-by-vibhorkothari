"use client";

import Image from "next/image";
import { useCountry } from "@/lib/country";
import { counterFor } from "@/lib/money";

export type CityCard = {
  name: string;
  img: string;
  desc: string;
};

export default function HomeCities({ cities }: { cities: CityCard[] }) {
  const { city, setCity } = useCountry();

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cities.map((entry) => {
        const titled = entry.name
          .toLowerCase()
          .split(" ")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
        const match = counterFor(titled);
        const proper =
          match.city.toUpperCase() === entry.name.toUpperCase() ? match.city : entry.name;
        const active = city.toUpperCase() === entry.name.toUpperCase();
        return (
          <li key={entry.name}>
            <button
              type="button"
              onClick={() => setCity(proper)}
              aria-pressed={active}
              className={`flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] border bg-white text-left shadow-sm transition hover:-translate-y-1 ${
                active ? "border-red ring-2 ring-red/30" : "border-black/10"
              }`}
            >
              <div className="relative h-44">
                <Image src={entry.img} alt="" fill className="object-cover" sizes="400px" />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-modak text-3xl uppercase leading-none text-red">{entry.name}</h3>
                  <span className="rounded-full bg-mustard px-3 py-1 font-mouse-memoirs text-lg text-dark-red">
                    {match.symbol} {match.currency}
                  </span>
                </div>
                <p className="font-mouse-memoirs text-lg leading-snug text-dark-red/80">{entry.desc}</p>
                <p className="mt-auto font-mouse-memoirs text-base uppercase tracking-[0.14em] text-mustard-dark">
                  {active ? "Prices showing for this counter" : "Show prices for this counter"}
                </p>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
