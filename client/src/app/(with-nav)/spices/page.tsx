import Link from "next/link";
import { getSiteConfig } from "@/config";
import { formatUsd } from "@/lib/api-base";
import { fetchSpices } from "@/lib/api-fetch";

export const dynamic = "force-dynamic";

function heatLabel(level: number): string {
  return "🌶️".repeat(Math.min(5, Math.max(1, level)));
}

export default async function SpicesPage() {
  const { brand } = getSiteConfig();
  const data = await fetchSpices();

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-8">
      <div className="space-y-3 text-center">
        <h1 className="text-balance font-modak text-red text-[clamp(2rem,5vw,3.5rem)] uppercase leading-[0.9]">
          {brand.name} spices
        </h1>
        <p className="font-mouse-memoirs text60 text-black/75">
          Rubs and finishing salts from MongoDB via the Node API.{" "}
          <Link href="/" className="text-red underline underline-offset-4">
            Home
          </Link>
        </p>
      </div>

      {!data?.items?.length ? (
        <div className="rounded-3xl border border-black/10 bg-white/60 p-8 text-center font-mouse-memoirs text60 text-black/70">
          <p className="mb-2 font-modak text-xl uppercase text-red">
            Spices unavailable
          </p>
          <p>
            Ensure MongoDB is running, API is up, then from repo root:{" "}
            <code className="rounded bg-black/5 px-1">npm run db:seed</code>.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-6">
          {data.items.map((item) => (
            <li
              key={item._id}
              className="rounded-3xl border border-black/10 bg-white/70 p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-modak text-2xl uppercase text-red">{item.name}</p>
                <p className="font-mouse-memoirs text-lg font-semibold text-dark-red">
                  {formatUsd(item.priceCents)}
                </p>
              </div>
              <p className="mt-1 text-lg" title={`Heat ${item.heatLevel}/5`}>
                {heatLabel(item.heatLevel)}
              </p>
              <p className="mt-2 font-mouse-memoirs text60 leading-relaxed text-black/80">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
