export type CollectionSlug =
  | "basico"
  | "bem-estar"
  | "casa"
  | "corporativo"
  | "design"
  | "design-signature"
  | "eco"
  | "outdoor"
  | "personalizada"
  | "carpetes";

export interface Collection {
  slug: CollectionSlug;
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
  collection: CollectionSlug;
  designer?: string;
  shortDescription: string;
  description: string;
  image: {
    src: string;
    remote: boolean;
  };
  variants: ProductVariant[];
}
