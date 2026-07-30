import Link from "next/link";
import { prisma } from "@/lib/db/prisma";
import { ButtonLink } from "@/components/ui/button";
import { DeleteCollectionButton } from "./delete-button";

export default async function AdminCollectionsPage() {
  const collections = await prisma.collection.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Coleções</h1>
          <p className="mt-2 text-ink/60">{collections.length} coleção(ões) cadastrada(s).</p>
        </div>
        <ButtonLink href="/admin/colecoes/nova">Nova coleção</ButtonLink>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line bg-charcoal/[0.03] text-xs uppercase tracking-wider text-ink/50">
            <tr>
              <th className="px-4 py-3">Nome</th>
              <th className="px-4 py-3">Identificador</th>
              <th className="px-4 py-3">Produtos</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {collections.map((c) => (
              <tr key={c.slug} className="border-b border-line last:border-0">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3 text-ink/60">{c.slug}</td>
                <td className="px-4 py-3 text-ink/60">{c._count.products}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-4">
                    <Link href={`/admin/colecoes/${c.slug}`} className="text-brand-green hover:underline">
                      Editar
                    </Link>
                    <DeleteCollectionButton slug={c.slug} name={c.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
