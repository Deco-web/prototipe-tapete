import Link from "next/link";
import { auth } from "@/auth";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { getOrdersByUser } from "@/lib/orders";
import { formatPriceCents } from "@/lib/pricing";
import { StatusBadge } from "@/components/orders/status-badge";

export default async function ContaPage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
        <h1 className="font-display text-3xl">Minha conta</h1>
        <p className="text-ink/60">Entre para ver seus pedidos e dados.</p>
        <ButtonLink href="/login">Entrar</ButtonLink>
      </Container>
    );
  }

  const orders = await getOrdersByUser(session.user.id);

  return (
    <Container className="py-14 sm:py-20">
      <h1 className="font-display text-4xl">Minha conta</h1>
      <p className="mt-2 text-ink/60">
        {session.user.name} · {session.user.email}
      </p>

      <div className="mt-10 rounded-2xl border border-line p-6">
        <h2 className="font-display text-xl">Pedidos</h2>

        {orders.length === 0 ? (
          <p className="mt-2 text-sm text-ink/60">
            Você ainda não tem pedidos. Que tal{" "}
            <Link href="/colecoes/basico" className="text-brand-green hover:underline">
              explorar nossas coleções
            </Link>
            ?
          </p>
        ) : (
          <ul className="mt-4 flex flex-col gap-3">
            {orders.map((order) => (
              <li key={order.id}>
                <Link
                  href={`/conta/pedidos/${order.id}`}
                  className="flex flex-col gap-2 rounded-xl border border-line p-4 transition-colors hover:border-brand-green sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium">{order.orderNumber}</p>
                    <p className="text-xs text-ink/50">
                      {new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(order.createdAt)} ·{" "}
                      {order.items.length} {order.items.length === 1 ? "item" : "itens"}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium">{formatPriceCents(order.totalCents)}</span>
                    <StatusBadge status={order.status} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Container>
  );
}
