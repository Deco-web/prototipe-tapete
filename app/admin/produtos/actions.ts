"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";

const VariantSchema = z.object({
  id: z.string().optional(),
  size: z.string().trim().min(1, "Informe o tamanho."),
  color: z.string().trim().min(1, "Informe a cor."),
  priceCents: z.number().int().min(0, "Preço inválido."),
  stockQty: z.number().int().min(0, "Estoque inválido."),
  weightKg: z.number().min(0, "Peso inválido."),
  widthCm: z.number().int().min(0, "Largura inválida."),
  heightCm: z.number().int().min(0, "Altura inválida."),
});

const ProductSchema = z.object({
  name: z.string().trim().min(2, "Informe um nome."),
  slug: z
    .string()
    .trim()
    .min(2, "Informe um identificador.")
    .regex(/^[a-z0-9-]+$/, "Use apenas letras minúsculas, números e hífens."),
  collectionSlug: z.string().trim().min(1, "Escolha uma coleção."),
  designer: z.string().trim().optional(),
  shortDescription: z.string().trim().min(2, "Informe uma descrição curta."),
  description: z.string().trim().min(2, "Informe uma descrição."),
  imageUrl: z.string().trim().min(1, "Informe a URL da imagem."),
  variants: z.array(VariantSchema).min(1, "Adicione pelo menos uma variante."),
});

export type ProductFormState = {
  errors?: {
    name?: string[];
    slug?: string[];
    collectionSlug?: string[];
    designer?: string[];
    shortDescription?: string[];
    description?: string[];
    imageUrl?: string[];
    variants?: string[];
  };
} | undefined;

function parseProductForm(formData: FormData) {
  let variants: unknown = [];
  try {
    variants = JSON.parse(String(formData.get("variants") ?? "[]"));
  } catch {
    variants = [];
  }

  return ProductSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    collectionSlug: formData.get("collectionSlug"),
    designer: formData.get("designer") || undefined,
    shortDescription: formData.get("shortDescription"),
    description: formData.get("description"),
    imageUrl: formData.get("imageUrl"),
    variants,
  });
}

export async function createProduct(
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();
  const parsed = parseProductForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.product.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) {
    return { errors: { slug: ["Já existe um produto com este identificador."] } };
  }

  const { variants, ...data } = parsed.data;

  await prisma.product.create({
    data: {
      ...data,
      variants: { create: variants.map((v) => ({ ...v, id: undefined })) },
    },
  });

  revalidatePath("/");
  revalidatePath(`/colecoes/${data.collectionSlug}`);
  redirect("/admin/produtos");
}

export async function updateProduct(
  productId: string,
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();
  const parsed = parseProductForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const current = await prisma.product.findUnique({ where: { id: productId } });
  if (!current) {
    return { errors: {} };
  }

  if (parsed.data.slug !== current.slug) {
    const existing = await prisma.product.findUnique({ where: { slug: parsed.data.slug } });
    if (existing) {
      return { errors: { slug: ["Já existe um produto com este identificador."] } };
    }
  }

  const { variants, ...data } = parsed.data;

  await prisma.$transaction(async (tx) => {
    await tx.product.update({ where: { id: productId }, data });

    const existingVariants = await tx.productVariant.findMany({ where: { productId } });
    const submittedIds = new Set(variants.filter((v) => v.id).map((v) => v.id!));
    const toDelete = existingVariants.filter((v) => !submittedIds.has(v.id)).map((v) => v.id);

    if (toDelete.length > 0) {
      await tx.productVariant.deleteMany({ where: { id: { in: toDelete } } });
    }

    for (const v of variants) {
      const { id, ...variantData } = v;
      if (id && existingVariants.some((existingVariant) => existingVariant.id === id)) {
        await tx.productVariant.update({ where: { id }, data: variantData });
      } else {
        await tx.productVariant.create({ data: { ...variantData, productId } });
      }
    }
  });

  revalidatePath("/");
  revalidatePath(`/colecoes/${current.collectionSlug}`);
  revalidatePath(`/colecoes/${data.collectionSlug}`);
  revalidatePath(`/produto/${current.slug}`);
  revalidatePath(`/produto/${data.slug}`);
  redirect("/admin/produtos");
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  const product = await prisma.product.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath(`/colecoes/${product.collectionSlug}`);
  revalidatePath("/admin/produtos");
}
