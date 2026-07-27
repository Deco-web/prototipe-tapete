import type { ProductVariant } from "@/lib/catalog/types";

export type PriceChannel = "varejo" | "lojista" | "representante";

const CHANNEL_MULTIPLIER: Record<PriceChannel, number> = {
  varejo: 1,
  lojista: 0.6,
  representante: 0.5,
};

export function getPriceForChannel(
  variant: ProductVariant,
  channel: PriceChannel = "varejo",
): number {
  return Math.round(variant.priceCents * CHANNEL_MULTIPLIER[channel]);
}

export function formatPriceCents(cents: number): string {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
