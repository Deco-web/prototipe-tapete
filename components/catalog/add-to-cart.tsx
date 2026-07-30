"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { Product } from "@/lib/catalog/types";
import { formatPriceCents } from "@/lib/pricing";
import { useCartStore } from "@/lib/cart/store";
import { Button } from "@/components/ui/button";

export function AddToCart({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const colors = useMemo(
    () => Array.from(new Set(product.variants.map((v) => v.color))),
    [product.variants],
  );
  const sizes = useMemo(
    () => Array.from(new Set(product.variants.map((v) => v.size))),
    [product.variants],
  );

  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState(sizes[0]);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const variant = product.variants.find((v) => v.color === color && v.size === size);

  function buildCartItem() {
    if (!variant) return null;
    return {
      productSlug: product.slug,
      productName: product.name,
      variantId: variant.id,
      size: variant.size,
      color: variant.color,
      priceCents: variant.priceCents,
      weightKg: variant.weightKg,
      image: product.imageUrl,
    };
  }

  function handleAdd() {
    const item = buildCartItem();
    if (!item) return;
    addItem(item, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
    toast.success(`${product.name} adicionado ao carrinho`, {
      description: `${item.color} · ${item.size} · ${qty} ${qty === 1 ? "unidade" : "unidades"}`,
    });
  }

  function handleBuyNow() {
    const item = buildCartItem();
    if (!item) return;
    addItem(item, qty);
    router.push("/checkout");
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-2xl font-medium">
        {variant ? formatPriceCents(variant.priceCents) : "Selecione as opções"}
      </p>

      <div>
        <p className="mb-2 text-xs uppercase tracking-widest text-ink/50">Cor</p>
        <div className="flex flex-wrap gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                c === color
                  ? "border-brand-green bg-brand-green/10 text-brand-green"
                  : "border-line hover:border-ink/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs uppercase tracking-widest text-ink/50">Tamanho</p>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                s === size
                  ? "border-brand-green bg-brand-green/10 text-brand-green"
                  : "border-line hover:border-ink/40"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs uppercase tracking-widest text-ink/50">Quantidade</p>
        <div className="inline-flex items-center rounded-full border border-line">
          <button
            className="h-10 w-10 cursor-pointer text-lg"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            −
          </button>
          <span className="w-8 text-center text-sm">{qty}</span>
          <button
            className="h-10 w-10 cursor-pointer text-lg"
            onClick={() => setQty((q) => Math.min(variant?.stockQty ?? 1, q + 1))}
          >
            +
          </button>
        </div>
        {variant && variant.stockQty <= 3 && (
          <p className="mt-2 text-xs text-brand-green">
            Últimas {variant.stockQty} unidades nesta opção.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          variant="secondary"
          onClick={handleAdd}
          disabled={!variant || variant.stockQty === 0}
          className="flex-1"
        >
          {justAdded ? "Adicionado ✓" : "Adicionar ao carrinho"}
        </Button>
        <Button onClick={handleBuyNow} disabled={!variant || variant.stockQty === 0} className="flex-1">
          Comprar agora
        </Button>
      </div>
    </div>
  );
}
