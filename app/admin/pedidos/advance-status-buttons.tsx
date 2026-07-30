"use client";

import { useTransition } from "react";
import type { OrderStatus } from "@prisma/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ORDER_STATUS_LABELS } from "@/components/orders/status-badge";
import { advanceOrderStatus } from "./actions";

export function AdvanceStatusButtons({
  orderId,
  options,
}: {
  orderId: string;
  options: OrderStatus[];
}) {
  const [isPending, startTransition] = useTransition();

  if (options.length === 0) {
    return <p className="text-sm text-ink/50">Este pedido não tem mais transições disponíveis.</p>;
  }

  function handleAdvance(status: OrderStatus) {
    startTransition(async () => {
      const result = await advanceOrderStatus(orderId, status);
      if (result?.message) {
        toast.error(result.message);
      }
    });
  }

  return (
    <div className="flex flex-wrap gap-3">
      {options.map((status) => (
        <Button
          key={status}
          variant="secondary"
          disabled={isPending}
          onClick={() => handleAdvance(status)}
        >
          {isPending ? "Atualizando…" : `Marcar como "${ORDER_STATUS_LABELS[status]}"`}
        </Button>
      ))}
    </div>
  );
}
