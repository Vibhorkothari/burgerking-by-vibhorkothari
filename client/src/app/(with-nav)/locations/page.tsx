import Image from "next/image";
import Link from "next/link";
import { getSiteConfig } from "@/config";
import PageHeader from "@/components/PageHeader";

const hours = "Daily · 11:00–23:00";

export default function LocationsPage() {
  const { copy, brand } = getSiteConfig();

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-6 sm:px-8">
      <PageHeader
        kicker={brand.navLogoLine2}
        title="Pickup cities"
        lede="Same flat top, six counters. Choose a country when you place the order and we’ll hold it at that window."
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {copy.takeaway.cities.map((city) => (
          <li key={city.name} className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-sm">
            <div className="relative h-44">
              <Image src={city.img} alt="" fill className="object-cover" sizes="400px" />
            </div>
            <div className="space-y-2 p-5">
              <h2 className="font-modak text-3xl uppercase leading-none text-red">{city.name}</h2>
              <p className="font-mouse-memoirs text-lg text-dark-red/80">{city.desc}</p>
              <p className="font-mouse-memoirs text-base uppercase tracking-[0.14em] text-mustard-dark">
                {hours}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <Link
        href="/menu"
        className="mx-auto rounded-full bg-red px-8 py-3 font-modak text-xl uppercase text-beige"
      >
        Order for pickup
      </Link>
    </main>
  );
}
