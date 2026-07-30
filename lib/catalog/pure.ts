// Helpers síncronos e sem dependência do Prisma — podem ser importados
// com segurança por componentes client (ex: search-panel.tsx), diferente
// de ./index.ts, que carrega o Prisma Client (só roda no servidor).
import type { Product } from "./types";

export function getVariant(product: Product, variantId: string) {
  return product.variants.find((v) => v.id === variantId);
}

export function getStartingPriceCents(product: { variants: { priceCents: number }[] }) {
  return Math.min(...product.variants.map((v) => v.priceCents));
}
