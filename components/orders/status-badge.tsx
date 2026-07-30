import type { OrderStatus } from "@prisma/client";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  RECEIVED: "Pedido recebido",
  PAYMENT_APPROVED: "Pagamento aprovado",
  SEPARATING: "Em separação",
  SHIPPED: "Enviado",
  DELIVERED: "Entregue",
  CANCELED: "Cancelado",
  REFUNDED: "Estornado",
};

const STATUS_CLASSES: Record<OrderStatus, string> = {
  RECEIVED: "bg-ink/10 text-ink",
  PAYMENT_APPROVED: "bg-brand-green/10 text-brand-green",
  SEPARATING: "bg-brand-green/10 text-brand-green",
  SHIPPED: "bg-brand-green/10 text-brand-green",
  DELIVERED: "bg-brand-green text-white",
  CANCELED: "bg-red-100 text-red-700",
  REFUNDED: "bg-red-100 text-red-700",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${STATUS_CLASSES[status]}`}
    >
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
