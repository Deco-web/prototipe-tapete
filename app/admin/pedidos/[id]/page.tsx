import Image from "next/image";
import { notFound } from "next/navigation";
import { getOrderById } from "@/lib/orders";
import { formatPriceCents } from "@/lib/pricing";
import { StatusBadge } from "@/components/orders/status-badge";
import { OrderTimeline } from "@/components/orders/order-timeline";
import { ALLOWED_TRANSITIONS } from "@/lib/orders/transitions";
import { AdvanceStatusButtons } from "../advance-status-buttons";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) {
    notFound();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Pedido {order.orderNumber}</h1>
          <p className="mt-1 text-sm text-ink/60">
            {order.user.name} · {order.user.email}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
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
            <p className="mt-2 text-sm text-ink/50">
              Pagamento: {order.paymentMethod} ({order.paymentStatus})
            </p>
          </div>

          <div className="rounded-2xl border border-line p-6">
            <h2 className="mb-4 font-display text-lg">Avançar status</h2>
            <AdvanceStatusButtons orderId={order.id} options={ALLOWED_TRANSITIONS[order.status]} />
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
            <h2 className="font-display text-lg">Timeline</h2>
            <div className="mt-4">
              <OrderTimeline events={order.statusEvents} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
