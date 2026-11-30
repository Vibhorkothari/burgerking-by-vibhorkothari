export type Counter = {
  city: string;
  country: string;
  currency: "USD" | "EUR" | "GBP" | "AUD" | "JPY" | "INR";
  locale: string;
  /** How many local major units one US dollar buys. */
  perUsd: number;
  decimals: 0 | 2;
  symbol: string;
};

export const COUNTERS: Counter[] = [
  { city: "New York", country: "United States", currency: "USD", locale: "en-US", perUsd: 1, decimals: 2, symbol: "$" },
  { city: "London", country: "United Kingdom", currency: "GBP", locale: "en-GB", perUsd: 0.79, decimals: 2, symbol: "£" },
  { city: "Berlin", country: "Germany", currency: "EUR", locale: "de-DE", perUsd: 0.92, decimals: 2, symbol: "€" },
  { city: "Sydney", country: "Australia", currency: "AUD", locale: "en-AU", perUsd: 1.53, decimals: 2, symbol: "A$" },
  { city: "Tokyo", country: "Japan", currency: "JPY", locale: "ja-JP", perUsd: 150, decimals: 0, symbol: "¥" },
  { city: "India", country: "India", currency: "INR", locale: "en-IN", perUsd: 84, decimals: 0, symbol: "₹" },
];

const BY_CITY = new Map(COUNTERS.map((counter) => [counter.city, counter]));

export function counterFor(city: string): Counter {
  return BY_CITY.get(city) ?? COUNTERS[0];
}

/** Menu prices are stored as US cents. This returns minor units for the counter. */
export function toMinor(usdCents: number, counter: Counter): number {
  const major = (usdCents / 100) * counter.perUsd;
  if (counter.decimals === 0) return Math.max(0, Math.round(major));
  return Math.max(0, Math.round(major * 100));
}

export function formatMinor(minor: number, counter: Counter): string {
  const amount = counter.decimals === 0 ? minor : minor / 100;
  return new Intl.NumberFormat(counter.locale, {
    style: "currency",
    currency: counter.currency,
    minimumFractionDigits: counter.decimals,
    maximumFractionDigits: counter.decimals,
  }).format(amount);
}

export function formatUsdCents(usdCents: number, counter: Counter): string {
  return formatMinor(toMinor(usdCents, counter), counter);
}

export function guessCounterCity(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Europe/London" || tz === "Europe/Dublin") return "London";
    if (tz.startsWith("Europe/")) return "Berlin";
    if (tz.startsWith("Australia/") || tz.startsWith("Pacific/Auckland")) return "Sydney";
    if (tz === "Asia/Tokyo") return "Tokyo";
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "India";
    if (tz.startsWith("America/")) return "New York";
  } catch {
    /* keep the default counter */
  }
  return "New York";
}
