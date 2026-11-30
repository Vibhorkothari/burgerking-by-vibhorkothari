import Image from "next/image";
import Link from "next/link";
import { getSiteConfig } from "@/config";
import { formatUsd } from "@/lib/api-base";
import { fetchMenu } from "@/lib/api-fetch";
import type { ApiMenuItem, MenuCategory } from "@/lib/api-types";

export const dynamic = "force-dynamic";

const categoryLabel: Record<MenuCategory, string> = {
  BURGERS: "Smash burgers",
  SIDES: "Sides",
  DRINKS: "Drinks",
};

function groupByCategory(items: ApiMenuItem[]) {
  const order: MenuCategory[] = ["BURGERS", "SIDES", "DRINKS"];
  const map = new Map<MenuCategory, ApiMenuItem[]>();
  for (const c of order) map.set(c, []);
  for (const item of items) {
    const list = map.get(item.category);
    if (list) list.push(item);
  }
  return order.map((c) => ({ category: c, items: map.get(c)! }));
}

export default async function MenuPage() {
  const { brand } = getSiteConfig();
  const data = await fetchMenu();

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-8">
      <div className="space-y-3 text-center">
        <h1 className="text-balance font-modak text-red text-[clamp(2rem,5vw,3.5rem)] uppercase leading-[0.9]">
          {brand.name} menu
        </h1>
        <p className="font-mouse-memoirs text60 text-black/75">
          Pulled live from the Node API + MongoDB.{" "}
          <Link href="/" className="text-red underline underline-offset-4">
            Back home
          </Link>
        </p>
      </div>

      {!data?.items?.length ? (
        <div className="rounded-3xl border border-black/10 bg-white/60 p-8 text-center font-mouse-memoirs text60 text-black/70">
          <p className="mb-2 font-modak text-xl uppercase text-red">
            Menu unavailable
          </p>
          <p>
            Start MongoDB (<code className="rounded bg-black/5 px-1">docker compose up -d</code>),
            run the API on port 4000, then from repo root:{" "}
            <code className="rounded bg-black/5 px-1">npm run db:seed</code> (Mongo must be up first).
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-14">
          {groupByCategory(data.items).map(({ category, items }) =>
            items.length ? (
              <section key={category} className="space-y-6">
                <h2 className="border-b border-black/10 pb-2 font-modak text-2xl uppercase tracking-wide text-red">
                  {categoryLabel[category]}
                </h2>
                <ul className="grid gap-8 md:grid-cols-2">
                  {items.map((item) => (
                    <li
                      key={item._id}
                      className="flex gap-4 overflow-hidden rounded-3xl border border-black/10 bg-white/70 p-4 shadow-sm"
                    >
                      {item.imagePath ? (
                        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl">
                          <Image
                            src={item.imagePath}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="112px"
                          />
                        </div>
                      ) : (
                        <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-mustard/30 px-2 text-center font-modak text-sm uppercase leading-none text-mustard-dark">
                          {brand.navLogoLine1}
                        </div>
                      )}
                      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
                        <p className="font-modak text-xl uppercase leading-tight text-red">
                          {item.name}
                        </p>
                        <p className="font-mouse-memoirs text-[0.95em] leading-snug text-black/75">
                          {item.description}
                        </p>
                        <p className="font-mouse-memoirs text-lg font-semibold text-dark-red">
                          {formatUsd(item.priceCents)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null
          )}
        </div>
      )}
    </main>
  );
}
