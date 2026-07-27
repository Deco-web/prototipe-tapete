import { collections, products } from "@/data/products";
import type { CollectionSlug } from "./types";

export * from "./types";

export function getCollections() {
  return collections;
}

export function getCollectionBySlug(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export function getProducts() {
  return products;
}

export function getProductsByCollection(slug: CollectionSlug | string) {
  return products.filter((p) => p.collection === slug);
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(count = 5) {
  return products.slice(0, count);
}

export function getVariant(productSlug: string, variantId: string) {
  const product = getProductBySlug(productSlug);
  return product?.variants.find((v) => v.id === variantId);
}

export function getStartingPriceCents(product: { variants: { priceCents: number }[] }) {
  return Math.min(...product.variants.map((v) => v.priceCents));
}

function normalize(str: string) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/**
 * Busca por nome do produto, coleção, designer e cores das variantes
 * (cada tapete de uma "família" tem cores com nomes próprios, ex:
 * "Trama Amarelo Mel" — a busca precisa achar isso por qualquer termo).
 */
export function searchProducts(query: string) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  return products.filter((p) => {
    const collection = getCollectionBySlug(p.collection);
    const haystack = normalize(
      [p.name, collection?.name ?? "", p.designer ?? "", ...p.variants.map((v) => v.color)].join(
        " ",
      ),
    );
    return terms.every((term) => haystack.includes(term));
  });
}
