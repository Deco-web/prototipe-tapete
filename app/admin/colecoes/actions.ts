"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";

const CollectionSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Informe um identificador.")
    .regex(/^[a-z0-9-]+$/, "Use apenas letras minúsculas, números e hífens."),
  name: z.string().trim().min(2, "Informe um nome."),
  tagline: z.string().trim().min(2, "Informe uma frase de efeito."),
  description: z.string().trim().min(2, "Informe uma descrição."),
});

export type CollectionFormState = {
  errors?: {
    slug?: string[];
    name?: string[];
    tagline?: string[];
    description?: string[];
  };
  message?: string;
} | undefined;

function parseCollectionForm(formData: FormData) {
  return CollectionSchema.safeParse({
    slug: formData.get("slug"),
    name: formData.get("name"),
    tagline: formData.get("tagline"),
    description: formData.get("description"),
  });
}

export async function createCollection(
  _prevState: CollectionFormState,
  formData: FormData,
): Promise<CollectionFormState> {
  await requireAdmin();
  const parsed = parseCollectionForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.collection.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) {
    return { errors: { slug: ["Já existe uma coleção com este identificador."] } };
  }

  await prisma.collection.create({ data: parsed.data });
  revalidatePath("/");
  redirect("/admin/colecoes");
}

export async function updateCollection(
  originalSlug: string,
  _prevState: CollectionFormState,
  formData: FormData,
): Promise<CollectionFormState> {
  await requireAdmin();
  const parsed = parseCollectionForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  if (parsed.data.slug !== originalSlug) {
    const existing = await prisma.collection.findUnique({ where: { slug: parsed.data.slug } });
    if (existing) {
      return { errors: { slug: ["Já existe uma coleção com este identificador."] } };
    }
  }

  await prisma.collection.update({ where: { slug: originalSlug }, data: parsed.data });
  revalidatePath("/");
  revalidatePath(`/colecoes/${originalSlug}`);
  revalidatePath(`/colecoes/${parsed.data.slug}`);
  redirect("/admin/colecoes");
}

export async function deleteCollection(slug: string) {
  await requireAdmin();
  const productCount = await prisma.product.count({ where: { collectionSlug: slug } });
  if (productCount > 0) {
    return {
      message: `Não é possível excluir: existem ${productCount} produto(s) nesta coleção.`,
    };
  }
  await prisma.collection.delete({ where: { slug } });
  revalidatePath("/");
  revalidatePath("/admin/colecoes");
}
