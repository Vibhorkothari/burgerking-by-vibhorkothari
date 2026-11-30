import Image from "next/image";
import { getSiteConfig } from "@/config";
import AddToTray from "@/components/AddToTray";
import PageHeader from "@/components/PageHeader";
import Price, { PriceNote } from "@/components/Price";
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
    <main className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-6 sm:px-8">
      <PageHeader
        kicker={brand.navLogoLine2}
        title="The menu"
        lede="Pressed patties, crisp edges, and the sides that belong next to them. Prices are what you pay at the counter."
      />
      <PriceNote />

      {!data?.items?.length ? (
        <div className="rounded-[1.75rem] border border-black/10 bg-white p-8 text-center font-mouse-memoirs text-xl text-dark-red/80 shadow-sm">
          <p className="mb-2 font-modak text-2xl uppercase text-red">
            Menu unavailable
          </p>
          <p>The kitchen list is offline. Start the API and seed the database, then refresh.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-16">
          {groupByCategory(data.items).map(({ category, items }) =>
            items.length ? (
              <section key={category} className="space-y-6">
                <div className="flex items-end justify-between gap-4 border-b border-black/10 pb-3">
                  <h2 className="font-modak text-3xl uppercase leading-none text-red">
                    {categoryLabel[category]}
                  </h2>
                  <p className="font-mouse-memoirs text-lg uppercase tracking-[0.16em] text-mustard-dark">
                    {items.length} {items.length === 1 ? "item" : "items"}
                  </p>
                </div>
                <ul className="grid gap-5 sm:grid-cols-2">
                  {items.map((item) => (
                    <li
                      key={item._id}
                      className="flex flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-[0_12px_32px_rgba(66,32,6,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(153,27,27,0.12)]"
                    >
                      <div className="relative h-48 bg-mustard/30">
                        {item.imagePath ? (
                          <Image
                            src={item.imagePath}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="(min-width: 640px) 50vw, 100vw"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center font-modak text-2xl uppercase text-mustard-dark">
                            {brand.navLogoLine1}
                          </div>
                        )}
                        <p className="absolute bottom-3 right-3 rounded-full bg-red px-3 py-1 font-mouse-memoirs text-lg text-beige shadow-md">
                          <Price usdCents={item.priceCents} />
                        </p>
                      </div>
                      <div className="flex flex-1 flex-col gap-2 p-5">
                        <h3 className="font-modak text-2xl uppercase leading-none text-red">
                          {item.name}
                        </h3>
                        <p className="font-mouse-memoirs text-lg leading-snug text-dark-red/75">
                          {item.description}
                        </p>
                        <AddToTray id={item._id} name={item.name} priceCents={item.priceCents} />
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
