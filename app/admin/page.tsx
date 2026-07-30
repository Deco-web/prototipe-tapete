import Link from "next/link";
import { prisma } from "@/lib/db/prisma";

export default async function AdminDashboardPage() {
  const [productCount, collectionCount, orderCount] = await Promise.all([
    prisma.product.count(),
    prisma.collection.count(),
    prisma.order.count(),
  ]);

  const cards = [
    { label: "Produtos", value: productCount, href: "/admin/produtos" },
    { label: "Coleções", value: collectionCount, href: "/admin/colecoes" },
    { label: "Pedidos", value: orderCount, href: "/admin/pedidos" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl">Painel</h1>
      <p className="mt-2 text-ink/60">Visão geral do catálogo e dos pedidos.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="rounded-2xl border border-line p-6 transition-colors hover:border-brand-green"
          >
            <p className="text-xs uppercase tracking-widest text-ink/50">{c.label}</p>
            <p className="mt-2 font-display text-3xl">{c.value}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
