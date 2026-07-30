import { prisma } from "@/lib/db/prisma";
import type { CollectionSlug, Product } from "./types";

export * from "./types";
export * from "./pure";

export async function getCollections() {
  return prisma.collection.findMany({ orderBy: { name: "asc" } });
}

export async function getCollectionBySlug(slug: string) {
  return prisma.collection.findUnique({ where: { slug } });
}

export async function getProducts(): Promise<Product[]> {
  const products = await prisma.product.findMany({
    include: { variants: true },
    orderBy: { createdAt: "asc" },
  });
  return products;
}

export async function getProductsByCollection(slug: CollectionSlug | string): Promise<Product[]> {
  const products = await prisma.product.findMany({
    where: { collectionSlug: slug },
    include: { variants: true },
    orderBy: { createdAt: "asc" },
  });
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return prisma.product.findUnique({
    where: { slug },
    include: { variants: true },
  });
}

export async function getFeaturedProducts(count = 5): Promise<Product[]> {
  const products = await prisma.product.findMany({
    take: count,
    include: { variants: true },
    orderBy: { createdAt: "asc" },
  });
  return products;
}

function normalize(str: string) {
  return str
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/**
 * Busca por nome do produto, coleção, designer e cores das variantes
 * (cada tapete de uma "família" tem cores com nomes próprios, ex:
 * "Trama Amarelo Mel" — a busca precisa achar isso por qualquer termo).
 */
export async function searchProducts(query: string): Promise<Product[]> {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  const [products, collections] = await Promise.all([getProducts(), getCollections()]);
  const collectionNameBySlug = new Map(collections.map((c) => [c.slug, c.name]));

  return products.filter((p) => {
    const collectionName = collectionNameBySlug.get(p.collectionSlug) ?? "";
    const haystack = normalize(
      [p.name, collectionName, p.designer ?? "", ...p.variants.map((v) => v.color)].join(" "),
    );
    return terms.every((term) => haystack.includes(term));
  });
}
