"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/db/prisma";
import { calculateShipping } from "@/lib/shipping";
import type { PaymentMethod } from "@/lib/payments";

const CreateOrderSchema = z.object({
  items: z.array(z.object({ variantId: z.string(), qty: z.number().int().min(1) })).min(1),
  address: z.object({
    cep: z.string().min(1),
    rua: z.string().min(1),
    numero: z.string().min(1),
    cidade: z.string().min(1),
    estado: z.string().min(1),
  }),
  shippingId: z.string(),
  paymentMethod: z.custom<PaymentMethod>((v) => v === "pix" || v === "cartao" || v === "boleto"),
  paymentStatus: z.union([z.literal("approved"), z.literal("pending")]),
  paymentReference: z.string(),
});

export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;

export async function createOrder(input: CreateOrderInput) {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Não autenticado.");
  }

  const parsed = CreateOrderSchema.parse(input);

  // Nunca confiar em preço/peso vindos do client — relê tudo do banco pelo
  // variantId antes de gravar o pedido.
  const variants = await prisma.productVariant.findMany({
    where: { id: { in: parsed.items.map((i) => i.variantId) } },
    include: { product: true },
  });

  const variantById = new Map(variants.map((v) => [v.id, v]));

  const orderItemsData = parsed.items.map((item) => {
    const variant = variantById.get(item.variantId);
    if (!variant) {
      throw new Error("Um dos itens do carrinho não existe mais.");
    }
    if (variant.stockQty < item.qty) {
      throw new Error(`Estoque insuficiente para ${variant.product.name} (${variant.color}, ${variant.size}).`);
    }
    return { variant, qty: item.qty };
  });

  const subtotalCents = orderItemsData.reduce(
    (sum, { variant, qty }) => sum + variant.priceCents * qty,
    0,
  );
  const totalWeightKg = orderItemsData.reduce(
    (sum, { variant, qty }) => sum + variant.weightKg * qty,
    0,
  );

  const shippingOption = calculateShipping(totalWeightKg).find((o) => o.id === parsed.shippingId);
  if (!shippingOption) {
    throw new Error("Opção de frete inválida.");
  }

  const totalCents = subtotalCents + shippingOption.priceCents;
  const orderNumber = `TSC-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  const initialStatus = parsed.paymentStatus === "approved" ? "PAYMENT_APPROVED" : "RECEIVED";

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        orderNumber,
        userId: session.user.id,
        status: initialStatus,
        paymentMethod: parsed.paymentMethod,
        paymentStatus: parsed.paymentStatus,
        subtotalCents,
        shippingCents: shippingOption.priceCents,
        totalCents,
        shippingLabel: shippingOption.label,
        addressCep: parsed.address.cep,
        addressRua: parsed.address.rua,
        addressNumero: parsed.address.numero,
        addressCidade: parsed.address.cidade,
        addressEstado: parsed.address.estado,
        items: {
          create: orderItemsData.map(({ variant, qty }) => ({
            productId: variant.productId,
            variantId: variant.id,
            productNameSnapshot: variant.product.name,
            sizeSnapshot: variant.size,
            colorSnapshot: variant.color,
            priceCentsSnapshot: variant.priceCents,
            weightKgSnapshot: variant.weightKg,
            imageUrlSnapshot: variant.product.imageUrl,
            qty,
          })),
        },
        statusEvents: {
          create:
            initialStatus === "PAYMENT_APPROVED"
              ? [{ status: "RECEIVED" as const }, { status: "PAYMENT_APPROVED" as const }]
              : [{ status: "RECEIVED" as const }],
        },
      },
    });

    for (const { variant, qty } of orderItemsData) {
      await tx.productVariant.update({
        where: { id: variant.id },
        data: { stockQty: { decrement: qty } },
      });
    }

    return created;
  });

  revalidatePath("/conta");

  return { orderNumber: order.orderNumber, status: order.status };
}
