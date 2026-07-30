import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { Container } from "@/components/ui/container";
import { getOrderById } from "@/lib/orders";
import { formatPriceCents } from "@/lib/pricing";
import { StatusBadge } from "@/components/orders/status-badge";
import { OrderTimeline } from "@/components/orders/order-timeline";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  if (!session?.user) {
    redirect(`/login?callbackUrl=/conta/pedidos/${id}`);
  }

  const order = await getOrderById(id);

  if (!order || order.userId !== session.user.id) {
    notFound();
  }

  return (
    <Container className="py-14 sm:py-20">
      <Link href="/conta" className="text-sm text-ink/50 hover:text-brand-green">
        ← Minha conta
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Pedido {order.orderNumber}</h1>
          <p className="mt-1 text-sm text-ink/60">
            {new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(order.createdAt)}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          {order.items.map((item) => (
            <div key={item.id} className="flex gap-4 rounded-2xl border border-line p-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-charcoal/5">
                <Image src={item.imageUrlSnapshot} alt={item.productNameSnapshot} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{item.productNameSnapshot}</p>
                <p className="text-sm text-ink/60">
                  {item.colorSnapshot} · {item.sizeSnapshot} · {item.qty}{" "}
                  {item.qty === 1 ? "unidade" : "unidades"}
                </p>
              </div>
              <p className="text-sm font-medium">
                {formatPriceCents(item.priceCentsSnapshot * item.qty)}
              </p>
            </div>
          ))}

          <div className="rounded-2xl border border-line p-6">
            <h2 className="font-display text-lg">Entrega</h2>
            <p className="mt-2 text-sm text-ink/70">
              {order.addressRua}, {order.addressNumero} — {order.addressCidade}/{order.addressEstado}
            </p>
            <p className="text-sm text-ink/50">CEP {order.addressCep}</p>
            <p className="mt-2 text-sm text-ink/70">{order.shippingLabel}</p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="rounded-2xl border border-line p-6">
            <h2 className="font-display text-lg">Resumo</h2>
            <div className="mt-4 flex justify-between text-sm">
              <span className="text-ink/60">Subtotal</span>
              <span>{formatPriceCents(order.subtotalCents)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-ink/60">Frete</span>
              <span>{formatPriceCents(order.shippingCents)}</span>
            </div>
            <div className="mt-4 flex justify-between border-t border-line pt-4 font-medium">
              <span>Total</span>
              <span>{formatPriceCents(order.totalCents)}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-line p-6">
            <h2 className="font-display text-lg">Acompanhamento</h2>
            <div className="mt-4">
              <OrderTimeline events={order.statusEvents} />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
