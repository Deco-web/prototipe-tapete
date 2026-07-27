export type PaymentMethod = "pix" | "cartao" | "boleto";

export interface PaymentRequest {
  method: PaymentMethod;
  amountCents: number;
  orderId: string;
}

export interface PaymentResult {
  status: "approved" | "pending";
  method: PaymentMethod;
  reference: string;
}

export async function processPayment(
  request: PaymentRequest,
): Promise<PaymentResult> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return {
    status: request.method === "boleto" ? "pending" : "approved",
    method: request.method,
    reference: `DEMO-${request.orderId}`,
  };
}
