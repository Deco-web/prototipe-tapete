export type CollectionSlug = string;

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  description: string;
}

export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  priceCents: number;
  stockQty: number;
  weightKg: number;
  widthCm: number;
  heightCm: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collectionSlug: string;
  designer?: string | null;
  shortDescription: string;
  description: string;
  imageUrl: string;
  variants: ProductVariant[];
}
