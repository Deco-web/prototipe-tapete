"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { useCartStore, cartTotals } from "@/lib/cart/store";
import { formatPriceCents } from "@/lib/pricing";
import { useHydrated } from "@/lib/utils/use-hydrated";

export default function CarrinhoPage() {
  const items = useCartStore((s) => s.items);
  const setQty = useCartStore((s) => s.setQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const hydrated = useHydrated();

  const { totalItems, totalCents } = cartTotals(items);

  if (!hydrated) {
    return null;
  }

  if (items.length === 0) {
    return (
      <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
        <h1 className="font-display text-3xl">Seu carrinho está vazio</h1>
        <p className="text-ink/60">Explore nossas coleções e encontre o tapete ideal.</p>
        <ButtonLink href="/colecoes/basico" className="mt-4">
          Explorar coleções
        </ButtonLink>
      </Container>
    );
  }

  return (
    <Container className="py-14 sm:py-20">
      <h1 className="font-display text-4xl">Carrinho</h1>
      <p className="mt-2 text-ink/60">{totalItems} item(ns)</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          {items.map((item) => (
            <div key={item.variantId} className="flex gap-4 border-b border-line pb-6">
              <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-charcoal/5">
                <Image src={item.image} alt={item.productName} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link
                    href={`/produto/${item.productSlug}`}
                    className="font-display text-lg hover:text-brand-green"
                  >
                    {item.productName}
                  </Link>
                  <p className="text-sm text-ink/50">
                    {item.color} · {item.size}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-line">
                    <button
                      className="h-8 w-8 cursor-pointer"
                      onClick={() => setQty(item.variantId, item.qty - 1)}
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm">{item.qty}</span>
                    <button
                      className="h-8 w-8 cursor-pointer"
                      onClick={() => setQty(item.variantId, item.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="font-medium">{formatPriceCents(item.priceCents * item.qty)}</p>
                </div>
              </div>
              <button
                onClick={() => removeItem(item.variantId)}
                className="self-start text-xs text-ink/40 hover:text-red-600"
                aria-label="Remover item"
              >
                Remover
              </button>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-line p-6">
          <h2 className="font-display text-xl">Resumo</h2>
          <div className="mt-4 flex justify-between text-sm">
            <span className="text-ink/60">Subtotal</span>
            <span>{formatPriceCents(totalCents)}</span>
          </div>
          <p className="mt-1 text-xs text-ink/40">Frete calculado no checkout.</p>
          <ButtonLink href="/checkout" className="mt-6 w-full">
            Finalizar compra
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
