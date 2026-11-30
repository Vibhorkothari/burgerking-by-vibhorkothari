"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SiteConfig } from "@/config/types";

const SiteContext = createContext<SiteConfig | null>(null);

export function SiteProvider({
  value,
  children,
}: {
  value: SiteConfig;
  children: ReactNode;
}) {
  return (
    <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
  );
}

export function useSite(): SiteConfig {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used within SiteProvider (see app/layout.tsx)");
  }
  return ctx;
}
