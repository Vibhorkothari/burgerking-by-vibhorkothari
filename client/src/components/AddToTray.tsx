"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";

export default function AddToTray({
  id,
  name,
  priceCents,
}: {
  id: string;
  name: string;
  priceCents: number;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        add({ id, name, priceCents });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1200);
      }}
      className="mt-auto rounded-full bg-red px-4 py-2 font-mouse-memoirs text-lg uppercase tracking-wide text-beige transition hover:bg-black"
    >
      {added ? "Added to tray" : "Add to tray"}
    </button>
  );
}
