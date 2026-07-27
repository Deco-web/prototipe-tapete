"use client";

import Link from "next/link";
import { useCartStore, cartTotals } from "@/lib/cart/store";
import { useHydrated } from "@/lib/utils/use-hydrated";

export function CartIndicator() {
  const items = useCartStore((s) => s.items);
  const hydrated = useHydrated();

  const { totalItems } = cartTotals(items);

  return (
    <Link
      href="/carrinho"
      className="relative inline-flex items-center justify-center rounded-full border border-current/20 px-4 py-2 text-sm hover:border-current/50 transition-colors"
      aria-label="Carrinho"
    >
      Carrinho
      {hydrated && totalItems > 0 && (
        <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-green px-1 text-xs font-medium text-white">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
