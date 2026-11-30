"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  COUNTERS,
  counterFor,
  formatMinor,
  formatUsdCents,
  guessCounterCity,
  toMinor,
  type Counter,
} from "@/lib/money";

const STORAGE_KEY = "bk-counter";

type CountryValue = {
  city: string;
  counter: Counter;
  countries: Counter[];
  setCity: (city: string) => void;
  format: (usdCents: number) => string;
  toMinor: (usdCents: number) => number;
  formatMinor: (minor: number) => string;
};

const CountryContext = createContext<CountryValue | null>(null);

export function CountryProvider({ children }: { children: ReactNode }) {
  const [city, setCityState] = useState("New York");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && counterFor(saved).city === saved) {
        setCityState(saved);
        return;
      }
    } catch {
      /* ignore a blocked store */
    }
    setCityState(guessCounterCity());
  }, []);

  const value = useMemo<CountryValue>(() => {
    const counter = counterFor(city);
    return {
      city: counter.city,
      counter,
      countries: COUNTERS,
      setCity(next) {
        const chosen = counterFor(next).city;
        setCityState(chosen);
        try {
          localStorage.setItem(STORAGE_KEY, chosen);
        } catch {
          /* the in-memory choice still applies */
        }
      },
      format: (usdCents) => formatUsdCents(usdCents, counter),
      toMinor: (usdCents) => toMinor(usdCents, counter),
      formatMinor: (minor) => formatMinor(minor, counter),
    };
  }, [city]);

  return <CountryContext.Provider value={value}>{children}</CountryContext.Provider>;
}

export function useCountry(): CountryValue {
  const ctx = useContext(CountryContext);
  if (!ctx) throw new Error("useCountry must be used within CountryProvider");
  return ctx;
}
