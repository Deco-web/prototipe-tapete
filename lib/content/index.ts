import { prisma } from "@/lib/db/prisma";
import { PAGE_SCHEMAS, PAGE_DEFAULTS, type PageKey } from "./schemas";

export * from "./schemas";

export async function getPageContent<K extends PageKey>(
  key: K,
): Promise<(typeof PAGE_DEFAULTS)[K]> {
  const row = await prisma.pageContent.findUnique({ where: { key } });
  if (!row) {
    return PAGE_DEFAULTS[key];
  }

  const schema = PAGE_SCHEMAS[key];
  const parsed = schema.safeParse(row.data);
  // Fallback pro padrão hardcoded se o registro salvo estiver corrompido/incompleto
  // (ex: schema mudou depois que o conteúdo foi salvo) — nunca quebra a página pública.
  return parsed.success ? (parsed.data as (typeof PAGE_DEFAULTS)[K]) : PAGE_DEFAULTS[key];
}
