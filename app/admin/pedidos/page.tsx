import Link from "next/link";
import { getAllOrders } from "@/lib/orders";
import { formatPriceCents } from "@/lib/pricing";
import { StatusBadge } from "@/components/orders/status-badge";

export default async function AdminOrdersPage() {
  const orders = await getAllOrders();

  return (
    <div>
      <h1 className="font-display text-3xl">Pedidos</h1>
      <p className="mt-2 text-ink/60">{orders.length} pedido(s).</p>

      {orders.length === 0 ? (
        <p className="mt-8 text-sm text-ink/60">Nenhum pedido ainda.</p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-charcoal/[0.03] text-xs uppercase tracking-wider text-ink/50">
              <tr>
                <th className="px-4 py-3">Pedido</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Data</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium">{order.orderNumber}</td>
                  <td className="px-4 py-3 text-ink/60">{order.user.name}</td>
                  <td className="px-4 py-3 text-ink/60">
                    {new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" }).format(order.createdAt)}
                  </td>
                  <td className="px-4 py-3 text-ink/60">{formatPriceCents(order.totalCents)}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/pedidos/${order.id}`} className="text-brand-green hover:underline">
                      Ver
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
