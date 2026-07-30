"use server";

import type { OrderStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { ALLOWED_TRANSITIONS } from "@/lib/orders/transitions";

export async function advanceOrderStatus(orderId: string, nextStatus: OrderStatus, note?: string) {
  await requireAdmin();

  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) {
    return { message: "Pedido não encontrado." };
  }

  const allowed = ALLOWED_TRANSITIONS[order.status];
  if (!allowed.includes(nextStatus)) {
    return { message: `Não é possível mudar de "${order.status}" para "${nextStatus}".` };
  }

  await prisma.$transaction([
    prisma.order.update({ where: { id: orderId }, data: { status: nextStatus } }),
    prisma.orderStatusEvent.create({
      data: { orderId, status: nextStatus, note: note || undefined },
    }),
  ]);

  revalidatePath("/admin/pedidos");
  revalidatePath(`/admin/pedidos/${orderId}`);
  revalidatePath("/conta");
}
