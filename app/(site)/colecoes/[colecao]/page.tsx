import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/catalog/product-grid";
import {
  getCollectionBySlug,
  getCollections,
  getProductsByCollection,
} from "@/lib/catalog";

export async function generateStaticParams() {
  const collections = await getCollections();
  return collections.map((c) => ({ colecao: c.slug }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ colecao: string }>;
}) {
  const { colecao } = await params;
  const collection = await getCollectionBySlug(colecao);

  if (!collection) {
    notFound();
  }

  const [products, collections] = await Promise.all([
    getProductsByCollection(collection.slug),
    getCollections(),
  ]);

  return (
    <div className="py-14 sm:py-20">
      <Container>
        <div className="flex flex-wrap gap-2 text-sm text-ink/50">
          {collections.map((c) => (
            <Link
              key={c.slug}
              href={`/colecoes/${c.slug}`}
              className={`rounded-full border px-4 py-1.5 transition-colors ${
                c.slug === collection.slug
                  ? "border-brand-green bg-brand-green/10 text-brand-green"
                  : "border-line hover:border-ink/40"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        <div className="mt-10 max-w-2xl">
          <h1 className="font-display text-4xl">{collection.name}</h1>
          <p className="mt-2 text-brand-green">{collection.tagline}</p>
          <p className="mt-4 text-ink/70">{collection.description}</p>
        </div>

        <div className="mt-12">
          <ProductGrid products={products} />
        </div>
      </Container>
    </div>
  );
}
