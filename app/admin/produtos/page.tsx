import Link from "next/link";
import { prisma } from "@/lib/db/prisma";
import { ButtonLink } from "@/components/ui/button";
import { formatPriceCents } from "@/lib/pricing";
import { getStartingPriceCents } from "@/lib/catalog/pure";
import { DeleteProductButton } from "./delete-button";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { variants: true, collection: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Produtos</h1>
          <p className="mt-2 text-ink/60">{products.length} produto(s) cadastrado(s).</p>
        </div>
        <ButtonLink href="/admin/produtos/novo">Novo produto</ButtonLink>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line bg-charcoal/[0.03] text-xs uppercase tracking-wider text-ink/50">
            <tr>
              <th className="px-4 py-3">Nome</th>
              <th className="px-4 py-3">Coleção</th>
              <th className="px-4 py-3">Variantes</th>
              <th className="px-4 py-3">A partir de</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 text-ink/60">{p.collection.name}</td>
                <td className="px-4 py-3 text-ink/60">{p.variants.length}</td>
                <td className="px-4 py-3 text-ink/60">
                  {p.variants.length > 0 ? formatPriceCents(getStartingPriceCents(p)) : "—"}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-4">
                    <Link href={`/admin/produtos/${p.id}`} className="text-brand-green hover:underline">
                      Editar
                    </Link>
                    <DeleteProductButton id={p.id} name={p.name} />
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
