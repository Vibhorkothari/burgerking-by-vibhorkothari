import type { MenuResponse, SpicesResponse } from "./api-types";
import { getApiBaseUrl } from "./api-base";

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${getApiBaseUrl()}${path}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchMenu(): Promise<MenuResponse | null> {
  return getJson<MenuResponse>("/menu");
}

export async function fetchSpices(): Promise<SpicesResponse | null> {
  return getJson<SpicesResponse>("/spices");
}
