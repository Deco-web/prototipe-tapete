"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { PAGE_SCHEMAS, PAGE_PATHS, type PageKey } from "@/lib/content/schemas";

export type ContentFormState = { errors?: Record<string, string[]> } | undefined;

export async function updatePageContent(
  key: PageKey,
  _prevState: ContentFormState,
  formData: FormData,
): Promise<ContentFormState> {
  const session = await requireAdmin();

  const schema = PAGE_SCHEMAS[key];
  const raw = Object.fromEntries(formData.entries());
  const parsed = schema.safeParse(raw);

  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }

  await prisma.pageContent.upsert({
    where: { key },
    create: { key, data: parsed.data, updatedById: session.user.id },
    update: { data: parsed.data, updatedById: session.user.id },
  });

  revalidatePath(PAGE_PATHS[key]);
  redirect("/admin/conteudo");
}
