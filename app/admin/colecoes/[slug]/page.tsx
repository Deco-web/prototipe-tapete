import { notFound } from "next/navigation";
import { prisma } from "@/lib/db/prisma";
import { CollectionForm } from "../collection-form";
import { updateCollection } from "../actions";

export default async function EditCollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await prisma.collection.findUnique({ where: { slug } });

  if (!collection) {
    notFound();
  }

  const boundUpdate = updateCollection.bind(null, collection.slug);

  return (
    <div>
      <h1 className="font-display text-3xl">Editar coleção</h1>
      <CollectionForm action={boundUpdate} defaultValues={collection} />
    </div>
  );
}
