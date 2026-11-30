import Image from "next/image";
import Link from "next/link";
import AddToTray from "@/components/AddToTray";
import HomeCities from "@/components/HomeCities";
import Price, { PriceNote } from "@/components/Price";
import { getSiteConfig } from "@/config";
import { fetchMenu, fetchSpices } from "@/lib/api-fetch";
import type { ApiMenuItem } from "@/lib/api-types";

const steps = [
  { n: "01", title: "Pick", body: "Smash burgers, sides, drinks, and the spice rack. Prices follow the counter you choose." },
  { n: "02", title: "Tray", body: "Add what you want. Change the count before you send it. The total stays in that city’s currency." },
  { n: "03", title: "Pickup", body: "Choose India, Berlin, London, New York, Sydney, or Tokyo. We hold the bag at that window." },
];

const build = [
  { src: "/img-webp/meat.webp", title: "The ball", body: "Fresh beef, loosely packed, so the smash can lace the edges." },
  { src: "/img-webp/cheese.webp", title: "The melt", body: "Cheese goes on while the crust is still loud, so it sheets instead of sitting." },
  { src: "/img-webp/lettuce.webp", title: "The cool", body: "Lettuce and pickles cut the fat. Nothing on the stack is there for show." },
  { src: "/img-webp/tomato.webp", title: "The bun", body: "Toasted, not dried out, and sturdy enough for the walk to the window." },
];

const day = [
  { time: "11:00", title: "Griddle on", body: "Steel heats until a drop of water skates. The first patties hit as the doors open." },
  { time: "All day", title: "Orders in", body: "Your tray becomes a ticket. The city on it is the counter that cooks it." },
  { time: "A few minutes", title: "Smash and stack", body: "Pressed thin, cheese draped, bun closed. Sides and a spice if you asked." },
  { time: "23:00", title: "Last call", body: "Same menu until close in every city. After that the steel comes down." },
];

function MenuCard({ item }: { item: ApiMenuItem }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-sm">
      <div className="relative h-44 bg-mustard/40">
        {item.imagePath ? (
          <Image src={item.imagePath} alt="" fill className="object-cover" sizes="360px" />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-modak text-2xl uppercase leading-none text-red">{item.name}</h3>
          <Price usdCents={item.priceCents} className="shrink-0 font-mouse-memoirs text-lg text-dark-red" />
        </div>
        <p className="font-mouse-memoirs text-lg leading-snug text-dark-red/75">{item.description}</p>
        <AddToTray id={item._id} name={item.name} priceCents={item.priceCents} />
      </div>
    </li>
  );
}

export default async function Home() {
  const { brand, assets, copy } = getSiteConfig();
  const [menu, spices] = await Promise.all([fetchMenu(), fetchSpices()]);
  const items = menu?.items ?? [];
  const burgers = items.filter((item) => item.category === "BURGERS");
  const sides = items.filter((item) => item.category === "SIDES");
  const drinks = items.filter((item) => item.category === "DRINKS");
  const rack = (spices?.items ?? []).slice(0, 3);

  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-14">
        <div className="space-y-5">
          <p className="font-mouse-memoirs text-sm uppercase tracking-[0.28em] text-mustard-dark">
            {brand.navLogoLine2}
          </p>
          <h1 className="font-modak text-[clamp(3rem,7vw,5.5rem)] uppercase leading-[0.86] text-red">
            Burger King
          </h1>
          <p className="max-w-xl font-mouse-memoirs text-2xl leading-snug text-dark-red/85">
            Smash patties on a hot flat top, melted cheese, and a bun that holds the stack. Six counters, including India. One menu. The price you see is the price at that window.
          </p>
          <PriceNote />
          <div className="flex flex-wrap gap-3">
            <Link href="/menu" className="rounded-full bg-red px-7 py-3 font-modak text-xl uppercase text-beige">
              Start an order
            </Link>
            <Link href="#counters" className="rounded-full border border-black/15 px-7 py-3 font-mouse-memoirs text-xl uppercase text-dark-red">
              Choose a country
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute left-1/2 top-[12%] -z-10 aspect-square w-[78%] -translate-x-1/2 rounded-full bg-mustard" />
          <Image
            src={assets.heroBurger}
            alt="Smash burger from Burger King by Vibhor Kothari"
            width={900}
            height={900}
            priority
            className="h-auto w-full object-contain"
          />
        </div>
      </section>

      <section className="bg-white/70 py-12">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 sm:grid-cols-3 sm:px-8">
          {steps.map((step) => (
            <article key={step.n} className="rounded-3xl border border-black/10 bg-beige p-6">
              <p className="font-mouse-memoirs text-sm uppercase tracking-[0.2em] text-mustard-dark">{step.n}</p>
              <h2 className="mt-2 font-modak text-3xl uppercase text-red">{step.title}</h2>
              <p className="mt-2 font-mouse-memoirs text-xl leading-snug text-dark-red/80">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="burgers" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-mouse-memoirs text-sm uppercase tracking-[0.22em] text-mustard-dark">The menu</p>
            <h2 className="mt-1 font-modak text-4xl uppercase leading-none text-red">On the flat top</h2>
          </div>
          <Link href="/menu" className="font-mouse-memoirs text-lg text-red underline underline-offset-4">
            Full menu
          </Link>
        </div>
        {burgers.length ? (
          <ul className="grid gap-5 md:grid-cols-3">
            {burgers.slice(0, 3).map((item) => (
              <MenuCard key={item._id} item={item} />
            ))}
          </ul>
        ) : (
          <p className="font-mouse-memoirs text-xl text-dark-red/70">The menu is offline until the API is running.</p>
        )}
      </section>

      <section className="bg-red py-14 text-beige">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mouse-memoirs text-sm uppercase tracking-[0.22em] text-mustard">How it’s made</p>
            <h2 className="mt-2 font-modak text-[clamp(2.4rem,5vw,4rem)] uppercase leading-[0.9]">
              Pressed thin. Finished hot.
            </h2>
            <p className="mt-4 max-w-md font-mouse-memoirs text-2xl leading-snug text-beige/90">
              {copy.hero.bottomLeft}
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {build.map((part) => (
              <li key={part.title} className="overflow-hidden rounded-[1.5rem] bg-beige text-dark-red">
                <div className="relative h-36">
                  <Image src={part.src} alt="" fill className="object-cover" sizes="280px" />
                </div>
                <div className="p-4">
                  <h3 className="font-modak text-2xl uppercase leading-none text-red">{part.title}</h3>
                  <p className="mt-2 font-mouse-memoirs text-lg leading-snug">{part.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-2">
        <div>
          <div className="mb-5 flex items-end justify-between">
            <h2 className="font-modak text-4xl uppercase leading-none text-red">Sides</h2>
            <Link href="/menu" className="font-mouse-memoirs text-lg text-red underline underline-offset-4">
              See all
            </Link>
          </div>
          <ul className="space-y-3">
            {sides.map((item) => (
              <li key={item._id} className="flex items-center justify-between gap-4 rounded-3xl border border-black/10 bg-white p-4">
                <div>
                  <p className="font-modak text-xl uppercase leading-none text-red">{item.name}</p>
                  <p className="mt-1 font-mouse-memoirs text-lg text-dark-red/70">{item.description}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <Price usdCents={item.priceCents} className="font-mouse-memoirs text-lg" />
                  <AddToTray id={item._id} name={item.name} priceCents={item.priceCents} />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-5 font-modak text-4xl uppercase leading-none text-red">Drinks</h2>
          <ul className="space-y-3">
            {drinks.map((item) => (
              <li key={item._id} className="flex items-center justify-between gap-4 rounded-3xl border border-black/10 bg-white p-4">
                <div>
                  <p className="font-modak text-xl uppercase leading-none text-red">{item.name}</p>
                  <p className="mt-1 font-mouse-memoirs text-lg text-dark-red/70">{item.description}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <Price usdCents={item.priceCents} className="font-mouse-memoirs text-lg" />
                  <AddToTray id={item._id} name={item.name} priceCents={item.priceCents} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white/70 py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="font-mouse-memoirs text-sm uppercase tracking-[0.22em] text-mustard-dark">After the flip</p>
              <h2 className="mt-1 font-modak text-4xl uppercase leading-none text-red">The spice rack</h2>
            </div>
            <Link href="/spices" className="font-mouse-memoirs text-lg text-red underline underline-offset-4">
              All spices
            </Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {rack.map((spice) => (
              <li key={spice._id} className="flex flex-col rounded-[1.75rem] border border-black/10 bg-beige p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-modak text-2xl uppercase leading-none text-red">{spice.name}</h3>
                  <Price usdCents={spice.priceCents} className="font-mouse-memoirs text-lg" />
                </div>
                <p className="mt-3 font-mouse-memoirs text-lg leading-snug text-dark-red/80">{spice.description}</p>
                <p className="mt-2 font-mouse-memoirs text-sm uppercase tracking-[0.16em] text-mustard-dark">
                  Heat {spice.heatLevel} / 5
                </p>
                <AddToTray id={`spice-${spice._id}`} name={spice.name} priceCents={spice.priceCents} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="counters" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="mb-6 max-w-2xl">
          <p className="font-mouse-memoirs text-sm uppercase tracking-[0.22em] text-mustard-dark">Six countries</p>
          <h2 className="mt-1 font-modak text-4xl uppercase leading-none text-red">Pick the counter. The currency follows.</h2>
          <p className="mt-3 font-mouse-memoirs text-xl leading-snug text-dark-red/80">
            Rupees in India, dollars in New York, pounds in London, euros in Berlin, Australian dollars in Sydney, yen in Tokyo. Tap a country and the menu above reprices.
          </p>
        </div>
        <HomeCities cities={copy.takeaway.cities.map((city) => ({ name: city.name, img: city.img, desc: city.desc }))} />
      </section>

      <section className="bg-dark-red py-14 text-beige">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-mouse-memoirs text-sm uppercase tracking-[0.22em] text-mustard">A day on the line</p>
            <h2 className="mt-2 font-modak text-4xl uppercase leading-[0.9]">Open to close, same smash.</h2>
            <p className="mt-4 font-mouse-memoirs text-xl leading-snug text-beige/80">Daily · 11:00–23:00 at every counter.</p>
          </div>
          <ol className="space-y-4">
            {day.map((beat) => (
              <li key={beat.title} className="grid gap-2 border-t border-beige/20 pt-4 sm:grid-cols-[8rem_1fr]">
                <p className="font-mouse-memoirs text-lg uppercase tracking-[0.14em] text-mustard">{beat.time}</p>
                <div>
                  <h3 className="font-modak text-2xl uppercase leading-none">{beat.title}</h3>
                  <p className="mt-1 font-mouse-memoirs text-xl leading-snug text-beige/85">{beat.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-[2rem]">
          <Image
            src={assets.ctaImage}
            alt="Smash burger ready for pickup"
            width={900}
            height={700}
            className="h-auto w-full object-cover"
          />
        </div>
        <div className="space-y-4">
          <p className="font-mouse-memoirs text-sm uppercase tracking-[0.22em] text-mustard-dark">{brand.name}</p>
          <h2 className="font-modak text-[clamp(2.4rem,5vw,4rem)] uppercase leading-[0.9] text-red">
            Hold the ticket. Take the bag.
          </h2>
          <p className="font-mouse-memoirs text-2xl leading-snug text-dark-red/85">
            Build a tray, pick the country, and send the order. The counter keeps it until you walk up.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/menu" className="rounded-full bg-red px-7 py-3 font-modak text-xl uppercase text-beige">
              Open the menu
            </Link>
            <Link href="/locations" className="rounded-full border border-black/15 px-7 py-3 font-mouse-memoirs text-xl uppercase text-dark-red">
              Counter hours
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
