import type { OrderStatus } from "@prisma/client";

export const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  RECEIVED: ["PAYMENT_APPROVED", "CANCELED"],
  PAYMENT_APPROVED: ["SEPARATING", "CANCELED", "REFUNDED"],
  SEPARATING: ["SHIPPED", "CANCELED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: ["REFUNDED"],
  CANCELED: [],
  REFUNDED: [],
};
