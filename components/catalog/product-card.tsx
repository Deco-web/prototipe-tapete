import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog/types";
import { getStartingPriceCents } from "@/lib/catalog/pure";
import { formatPriceCents } from "@/lib/pricing";

export function ProductCard({ product }: { product: Product }) {
  const startingPrice = getStartingPriceCents(product);

  return (
    <Link href={`/produto/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-charcoal/5">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4">
        <h3 className="font-display text-lg">{product.name}</h3>
        {product.designer && (
          <p className="text-xs text-ink/50">Designer {product.designer}</p>
        )}
        <p className="mt-1 text-sm text-ink/70">
          a partir de <span className="font-medium text-ink">{formatPriceCents(startingPrice)}</span>
        </p>
      </div>
    </Link>
  );
}
