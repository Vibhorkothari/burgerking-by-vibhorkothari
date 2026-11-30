"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "bk-tray";

export type TrayItem = {
  id: string;
  name: string;
  priceCents: number;
  qty: number;
};

type CartValue = {
  items: TrayItem[];
  count: number;
  totalCents: number;
  add: (item: Omit<TrayItem, "qty">) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<TrayItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as TrayItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed.filter((item) => item?.id && item.qty > 0));
        }
      }
    } catch {
      /* ignore a bad tray */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const value = useMemo<CartValue>(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const totalCents = items.reduce((sum, item) => sum + item.priceCents * item.qty, 0);
    return {
      items,
      count,
      totalCents,
      add(item) {
        setItems((current) => {
          const existing = current.find((line) => line.id === item.id);
          if (!existing) return [...current, { ...item, qty: 1 }];
          return current.map((line) =>
            line.id === item.id ? { ...line, qty: Math.min(20, line.qty + 1) } : line
          );
        });
      },
      setQty(id, qty) {
        setItems((current) =>
          qty <= 0
            ? current.filter((line) => line.id !== id)
            : current.map((line) =>
                line.id === id ? { ...line, qty: Math.min(20, qty) } : line
              )
        );
      },
      clear() {
        setItems([]);
      },
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
