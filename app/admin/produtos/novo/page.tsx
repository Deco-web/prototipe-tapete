import { prisma } from "@/lib/db/prisma";
import { ProductForm } from "../product-form";
import { createProduct } from "../actions";

export default async function NewProductPage() {
  const collections = await prisma.collection.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h1 className="font-display text-3xl">Novo produto</h1>
      <ProductForm action={createProduct} collections={collections} />
    </div>
  );
}
