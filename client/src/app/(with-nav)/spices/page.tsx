import { getSiteConfig } from "@/config";
import AddToTray from "@/components/AddToTray";
import PageHeader from "@/components/PageHeader";
import Price, { PriceNote } from "@/components/Price";
import { fetchSpices } from "@/lib/api-fetch";

export const dynamic = "force-dynamic";

function Heat({ level }: { level: number }) {
  const filled = Math.min(5, Math.max(1, level));
  return (
    <span className="flex items-center gap-1.5" aria-label={`Heat ${filled} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`h-2.5 w-2.5 rounded-full ${i < filled ? "bg-red" : "bg-black/10"}`}
        />
      ))}
    </span>
  );
}

export default async function SpicesPage() {
  const { brand } = getSiteConfig();
  const data = await fetchSpices();

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-12 px-5 py-6 sm:px-8">
      <PageHeader
        kicker={brand.navLogoLine2}
        title="The spice rack"
        lede="Rubs and finishing salts for the crust. A few shakes after the flip is the whole trick."
      />
      <PriceNote />

      {!data?.items?.length ? (
        <div className="rounded-[1.75rem] border border-black/10 bg-white p-8 text-center font-mouse-memoirs text-xl text-dark-red/80 shadow-sm">
          <p className="mb-2 font-modak text-2xl uppercase text-red">Spices unavailable</p>
          <p>The rack is empty until the API is running and the database is seeded.</p>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2">
          {data.items.map((item) => (
            <li
              key={item._id}
              className="flex flex-col gap-3 rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-[0_12px_32px_rgba(66,32,6,0.06)]"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-modak text-[1.7rem] uppercase leading-none text-red">
                  {item.name}
                </h2>
                <p className="shrink-0 rounded-full bg-mustard px-3 py-1 font-mouse-memoirs text-lg text-dark-red">
                  <Price usdCents={item.priceCents} />
                </p>
              </div>
              <Heat level={item.heatLevel} />
              <p className="font-mouse-memoirs text-xl leading-snug text-dark-red/80">
                {item.description}
              </p>
              <AddToTray id={`spice-${item._id}`} name={item.name} priceCents={item.priceCents} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
