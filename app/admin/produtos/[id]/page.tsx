import { notFound } from "next/navigation";
import { prisma } from "@/lib/db/prisma";
import { ProductForm } from "../product-form";
import { updateProduct } from "../actions";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, collections] = await Promise.all([
    prisma.product.findUnique({ where: { id }, include: { variants: true } }),
    prisma.collection.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!product) {
    notFound();
  }

  const boundUpdate = updateProduct.bind(null, product.id);

  return (
    <div>
      <h1 className="font-display text-3xl">Editar produto</h1>
      <ProductForm
        action={boundUpdate}
        collections={collections}
        defaultValues={{
          name: product.name,
          slug: product.slug,
          collectionSlug: product.collectionSlug,
          designer: product.designer,
          shortDescription: product.shortDescription,
          description: product.description,
          imageUrl: product.imageUrl,
          variants: product.variants.map((v) => ({
            id: v.id,
            size: v.size,
            color: v.color,
            priceCents: v.priceCents,
            stockQty: v.stockQty,
            weightKg: v.weightKg,
            widthCm: v.widthCm,
            heightCm: v.heightCm,
          })),
        }}
      />
    </div>
  );
}
