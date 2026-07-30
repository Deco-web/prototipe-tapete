"use client";

import Link from "next/link";
import { useCartStore, cartTotals } from "@/lib/cart/store";
import { useHydrated } from "@/lib/utils/use-hydrated";
import { CartIcon } from "@/components/ui/cart-icon";

export function CartIndicator() {
  const items = useCartStore((s) => s.items);
  const hydrated = useHydrated();

  const { totalItems } = cartTotals(items);

  return (
    <Link
      href="/carrinho"
      className="relative inline-flex items-center justify-center rounded-full p-2 transition-colors hover:text-brand-green-light"
      aria-label={
        hydrated && totalItems > 0 ? `Carrinho, ${totalItems} ${totalItems === 1 ? "item" : "itens"}` : "Carrinho"
      }
    >
      <CartIcon className="h-6 w-6" />
      {hydrated && totalItems > 0 && (
        <span className="absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-green px-1 text-xs font-medium text-white">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
