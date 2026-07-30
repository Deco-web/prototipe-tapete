import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { AddToCart } from "@/components/catalog/add-to-cart";
import { getCollectionBySlug, getProductBySlug, getProducts } from "@/lib/catalog";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const collection = await getCollectionBySlug(product.collectionSlug);

  return (
    <div className="py-10 sm:py-16">
      <Container>
        <nav className="mb-8 text-sm text-ink/50">
          <Link href="/" className="hover:text-brand-green">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href={`/colecoes/${product.collectionSlug}`} className="hover:text-brand-green">
            {collection?.name}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-charcoal/5">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-brand-green">{collection?.name}</p>
            <h1 className="mt-2 font-display text-4xl">{product.name}</h1>
            {product.designer && (
              <p className="mt-1 text-sm text-ink/50">Designer {product.designer}</p>
            )}
            <p className="mt-4 text-ink/70">{product.description}</p>

            <div className="mt-8">
              <AddToCart product={product} />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
