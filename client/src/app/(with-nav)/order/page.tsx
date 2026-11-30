"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCountry } from "@/lib/country";
import { useCart } from "@/lib/cart";

function apiBase(): string {
  const value = process.env.NEXT_PUBLIC_API_URL?.trim();
  return (value || "http://127.0.0.1:4000").replace(/\/$/, "");
}

export default function OrderPage() {
  const { items, setQty, clear } = useCart();
  const { city, setCity, countries, format, toMinor, formatMinor, counter } = useCountry();
  const lines = items.map((item) => ({ ...item, minor: toMinor(item.priceCents) }));
  const totalMinor = lines.reduce((sum, item) => sum + item.minor * item.qty, 0);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (orderId) window.scrollTo({ top: 0 });
  }, [orderId]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    setPending(true);
    try {
      const res = await fetch(`${apiBase()}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? "").trim(),
          email: String(data.get("email") ?? "").trim(),
          location: city,
          currency: counter.currency,
          notes: String(data.get("notes") ?? "").trim(),
          items: lines.map((item) => ({
            name: item.name,
            priceCents: item.minor,
            qty: item.qty,
          })),
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string; error?: string };
      if (!res.ok) {
        setNotice({ type: "err", text: body.error ?? `Request failed (${res.status})` });
        return;
      }
      setOrderId(body.id ?? "");
      clear();
      form.reset();
      setNotice({
        type: "ok",
        text: `Order placed for ${formatMinor(totalMinor)}. We’ll have it ready at the ${city} counter.`,
      });
    } catch {
      setNotice({ type: "err", text: "Could not reach the kitchen. Is the API running?" });
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-6 sm:px-8">
      <header className="space-y-2">
        <p className="font-mouse-memoirs text-sm uppercase tracking-[0.28em] text-mustard-dark">
          Your tray
        </p>
        <h1 className="font-modak text-[clamp(2.2rem,5vw,3.6rem)] uppercase leading-none text-red">
          Place the order
        </h1>
      </header>

      {!items.length && !orderId ? (
        <div className="rounded-[1.75rem] border border-black/10 bg-white p-8 text-center shadow-sm">
          <p className="font-modak text-2xl uppercase text-red">The tray is empty</p>
          <p className="mt-2 font-mouse-memoirs text-xl text-dark-red/75">
            Start with a smash, then add a side or a spice.
          </p>
          <Link
            href="/menu"
            className="mt-5 inline-block rounded-full bg-red px-6 py-2 font-mouse-memoirs text-lg uppercase text-beige"
          >
            Open the menu
          </Link>
        </div>
      ) : null}

      {items.length ? (
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-4 rounded-3xl border border-black/10 bg-white p-4"
              >
                <div>
                  <p className="font-modak text-xl uppercase leading-none text-red">{item.name}</p>
                  <p className="mt-1 font-mouse-memoirs text-lg text-dark-red/70">
                    {format(item.priceCents)} each
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Fewer ${item.name}`}
                    onClick={() => setQty(item.id, item.qty - 1)}
                    className="h-9 w-9 rounded-full border border-black/15 font-mouse-memoirs text-xl"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-mouse-memoirs text-xl">{item.qty}</span>
                  <button
                    type="button"
                    aria-label={`More ${item.name}`}
                    onClick={() => setQty(item.id, item.qty + 1)}
                    className="h-9 w-9 rounded-full border border-black/15 font-mouse-memoirs text-xl"
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
            <li className="flex items-center justify-between px-2 pt-2 font-mouse-memoirs text-2xl">
              <span>Total</span>
              <span className="text-red">{formatMinor(totalMinor)}</span>
            </li>
          </ul>

          <form onSubmit={onSubmit} className="space-y-4 rounded-[1.75rem] bg-white p-6 shadow-sm">
            <label className="block space-y-1 font-mouse-memoirs text-lg">
              <span className="uppercase tracking-wide text-dark-red/70">Name</span>
              <input name="name" required maxLength={120} className="w-full rounded-2xl border border-black/10 bg-beige px-4 py-3 outline-none focus:ring-2 focus:ring-red/30" />
            </label>
            <label className="block space-y-1 font-mouse-memoirs text-lg">
              <span className="uppercase tracking-wide text-dark-red/70">Email</span>
              <input name="email" type="email" required maxLength={254} className="w-full rounded-2xl border border-black/10 bg-beige px-4 py-3 outline-none focus:ring-2 focus:ring-red/30" />
            </label>
            <label className="block space-y-1 font-mouse-memoirs text-lg">
              <span className="uppercase tracking-wide text-dark-red/70">Pickup city</span>
              <select
                name="location"
                required
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="w-full rounded-2xl border border-black/10 bg-beige px-4 py-3 outline-none focus:ring-2 focus:ring-red/30"
              >
                {countries.map((option) => (
                  <option key={option.city} value={option.city}>
                    {option.city} · {option.currency}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1 font-mouse-memoirs text-lg">
              <span className="uppercase tracking-wide text-dark-red/70">Notes</span>
              <textarea name="notes" rows={3} maxLength={500} className="w-full rounded-2xl border border-black/10 bg-beige px-4 py-3 outline-none focus:ring-2 focus:ring-red/30" />
            </label>
            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-full bg-red py-3 font-modak text-xl uppercase text-beige transition hover:bg-black disabled:opacity-50"
            >
              {pending ? "Placing…" : `Place order · ${formatMinor(totalMinor)}`}
            </button>
          </form>
        </div>
      ) : null}

      {orderId && notice?.type === "ok" ? (
        <section role="status" className="rounded-[1.75rem] bg-red px-6 py-8 text-beige shadow-md sm:px-10">
          <p className="font-mouse-memoirs text-sm uppercase tracking-[0.28em] text-mustard">Pickup ticket</p>
          <p className="mt-2 font-mouse-memoirs text-6xl tracking-[0.18em] leading-none">{orderId.slice(-6).toUpperCase()}</p>
          <p className="mt-4 max-w-lg font-mouse-memoirs text-2xl leading-snug">{notice.text}</p>
          <Link
            href="/menu"
            className="mt-6 inline-block rounded-full bg-beige px-6 py-2 font-mouse-memoirs text-lg uppercase text-red"
          >
            Order again
          </Link>
        </section>
      ) : null}

      {notice?.type === "err" ? (
        <p role="status" className="font-mouse-memoirs text-xl text-red">
          {notice.text}
        </p>
      ) : null}
    </main>
  );
}
