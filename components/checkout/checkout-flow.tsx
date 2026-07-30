"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { useCartStore, cartTotals } from "@/lib/cart/store";
import { formatPriceCents } from "@/lib/pricing";
import { calculateShipping, type ShippingOption } from "@/lib/shipping";
import { processPayment, type PaymentMethod } from "@/lib/payments";
import { useHydrated } from "@/lib/utils/use-hydrated";
import { createOrder } from "@/app/(site)/checkout/actions";

type Step = "endereco" | "frete" | "pagamento" | "confirmacao";

const STEP_LABELS: Record<Step, string> = {
  endereco: "Endereço",
  frete: "Frete",
  pagamento: "Pagamento",
  confirmacao: "Confirmação",
};

const STEP_ORDER: Step[] = ["endereco", "frete", "pagamento", "confirmacao"];

export function CheckoutFlow({ userName }: { userName: string }) {
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const hydrated = useHydrated();

  const { totalCents, totalWeightKg } = cartTotals(items);

  const [step, setStep] = useState<Step>("endereco");
  const [address, setAddress] = useState({
    cep: "",
    rua: "",
    numero: "",
    cidade: "",
    estado: "",
  });
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [shippingId, setShippingId] = useState<string | null>(null);
  const [method, setMethod] = useState<PaymentMethod>("pix");
  const [processing, setProcessing] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<"approved" | "pending" | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [confirmedTotals, setConfirmedTotals] = useState<{
    subtotalCents: number;
    shippingCents: number;
    totalCents: number;
  } | null>(null);

  const shipping = shippingOptions.find((o) => o.id === shippingId);
  const grandTotal = totalCents + (shipping?.priceCents ?? 0);

  const displayedSubtotal = confirmedTotals?.subtotalCents ?? totalCents;
  const displayedShipping = confirmedTotals?.shippingCents ?? shipping?.priceCents;
  const displayedTotal = confirmedTotals?.totalCents ?? grandTotal;

  const stepIndex = STEP_ORDER.indexOf(step);

  function handleAddressSubmit(e: React.FormEvent) {
    e.preventDefault();
    const options = calculateShipping(totalWeightKg);
    setShippingOptions(options);
    setShippingId(options[0]?.id ?? null);
    setStep("frete");
  }

  async function handlePayment(e: React.FormEvent) {
    e.preventDefault();
    if (!shipping) return;
    setProcessing(true);
    setOrderError(null);

    const tempOrderId = `TEMP-${Date.now().toString(36).toUpperCase()}`;
    const result = await processPayment({
      method,
      amountCents: grandTotal,
      orderId: tempOrderId,
    });

    try {
      const order = await createOrder({
        items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })),
        address,
        shippingId: shipping.id,
        paymentMethod: method,
        paymentStatus: result.status,
        paymentReference: result.reference,
      });

      setOrderNumber(order.orderNumber);
      setPaymentStatus(result.status);
      setConfirmedTotals({
        subtotalCents: totalCents,
        shippingCents: shipping.priceCents,
        totalCents: grandTotal,
      });
      setStep("confirmacao");
      clear();
    } catch (error) {
      setOrderError(error instanceof Error ? error.message : "Não foi possível finalizar o pedido.");
    } finally {
      setProcessing(false);
    }
  }

  if (!hydrated) {
    return null;
  }

  if (items.length === 0 && step !== "confirmacao") {
    return (
      <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
        <h1 className="font-display text-3xl">
          Seu carrinho está vazio
        </h1>
        <p className="text-ink/60">Adicione produtos antes de continuar para o checkout.</p>
      </Container>
    );
  }

  return (
    <Container className="py-14 sm:py-20">
      <p className="text-sm text-ink/60">Olá, {userName}</p>
      <h1 className="mt-1 font-display text-4xl">Checkout</h1>

      <ol className="mt-8 flex flex-wrap gap-4 text-sm">
        {STEP_ORDER.map((s, i) => (
          <li
            key={s}
            className={`flex items-center gap-2 ${
              i <= stepIndex ? "text-brand-green" : "text-ink/40"
            }`}
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs ${
                i <= stepIndex ? "border-brand-green bg-brand-green/10" : "border-line"
              }`}
            >
              {i + 1}
            </span>
            {STEP_LABELS[s]}
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {step === "endereco" && (
            <form onSubmit={handleAddressSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <label className="col-span-2 flex flex-col gap-2 text-sm sm:col-span-1">
                  CEP
                  <input
                    required
                    value={address.cep}
                    onChange={(e) => setAddress((a) => ({ ...a, cep: e.target.value }))}
                    className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
                    placeholder="00000-000"
                  />
                </label>
                <label className="col-span-2 flex flex-col gap-2 text-sm sm:col-span-1">
                  Número
                  <input
                    required
                    value={address.numero}
                    onChange={(e) => setAddress((a) => ({ ...a, numero: e.target.value }))}
                    className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
                  />
                </label>
                <label className="col-span-2 flex flex-col gap-2 text-sm">
                  Rua
                  <input
                    required
                    value={address.rua}
                    onChange={(e) => setAddress((a) => ({ ...a, rua: e.target.value }))}
                    className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
                  />
                </label>
                <label className="col-span-2 flex flex-col gap-2 text-sm sm:col-span-1">
                  Cidade
                  <input
                    required
                    value={address.cidade}
                    onChange={(e) => setAddress((a) => ({ ...a, cidade: e.target.value }))}
                    className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
                  />
                </label>
                <label className="col-span-2 flex flex-col gap-2 text-sm sm:col-span-1">
                  Estado
                  <input
                    required
                    maxLength={2}
                    value={address.estado}
                    onChange={(e) =>
                      setAddress((a) => ({ ...a, estado: e.target.value.toUpperCase() }))
                    }
                    className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
                    placeholder="SP"
                  />
                </label>
              </div>
              <Button type="submit" className="mt-2 w-fit">
                Calcular frete
              </Button>
            </form>
          )}

          {step === "frete" && (
            <div className="flex flex-col gap-4">
              {shippingOptions.map((option) => (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 text-sm ${
                    shippingId === option.id ? "border-brand-green bg-brand-green/5" : "border-line"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingId === option.id}
                      onChange={() => setShippingId(option.id)}
                    />
                    <span>
                      <span className="block font-medium">{option.label}</span>
                      <span className="block text-ink/50">{option.etaDays}</span>
                    </span>
                  </span>
                  <span className="font-medium">{formatPriceCents(option.priceCents)}</span>
                </label>
              ))}
              <Button onClick={() => setStep("pagamento")} className="mt-2 w-fit">
                Ir para pagamento
              </Button>
            </div>
          )}

          {step === "pagamento" && (
            <form onSubmit={handlePayment} className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-2">
                {(["pix", "cartao", "boleto"] as PaymentMethod[]).map((m) => (
                  <button
                    type="button"
                    key={m}
                    onClick={() => setMethod(m)}
                    className={`rounded-full border px-5 py-2 text-sm capitalize transition-colors ${
                      method === m
                        ? "border-brand-green bg-brand-green/10 text-brand-green"
                        : "border-line hover:border-ink/40"
                    }`}
                  >
                    {m === "cartao" ? "Cartão" : m}
                  </button>
                ))}
              </div>

              {method === "pix" && (
                <p className="rounded-xl border border-line p-4 text-sm text-ink/60">
                  Um QR Code Pix (simulado) seria exibido aqui na integração real.
                </p>
              )}
              {method === "boleto" && (
                <p className="rounded-xl border border-line p-4 text-sm text-ink/60">
                  O boleto (simulado) seria gerado e enviado por e-mail na integração real.
                </p>
              )}
              {method === "cartao" && (
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Número do cartão"
                    className="col-span-2 rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
                  />
                  <input
                    required
                    placeholder="Validade (MM/AA)"
                    className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
                  />
                  <input
                    required
                    placeholder="CVV"
                    className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
                  />
                </div>
              )}

              {orderError && <p className="text-sm text-red-600">{orderError}</p>}

              <Button type="submit" disabled={processing} className="w-fit">
                {processing ? "Processando…" : "Finalizar pedido"}
              </Button>
            </form>
          )}

          {step === "confirmacao" && (
            <div className="rounded-2xl border border-brand-green/30 bg-brand-green/5 p-8">
              <h2 className="font-display text-2xl text-brand-green">
                {paymentStatus === "pending" ? "Pedido recebido" : "Pagamento aprovado"}
              </h2>
              <p className="mt-2 text-sm text-ink/60">Pedido {orderNumber}</p>
              <p className="mt-4 text-ink/70">
                {paymentStatus === "pending"
                  ? "Assim que o pagamento for confirmado, enviaremos a atualização por e-mail."
                  : "Obrigado pela compra! Você receberá os detalhes de rastreio por e-mail."}
              </p>
              <p className="mt-6 text-xs text-ink/40">
                Ambiente de demonstração — nenhum pagamento real foi processado.
              </p>
            </div>
          )}
        </div>

        <div className="h-fit rounded-2xl border border-line p-6">
          <h2 className="font-display text-xl">Resumo do pedido</h2>
          <div className="mt-4 flex justify-between text-sm">
            <span className="text-ink/60">Subtotal</span>
            <span>{formatPriceCents(displayedSubtotal)}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-ink/60">Frete</span>
            <span>{displayedShipping !== undefined ? formatPriceCents(displayedShipping) : "—"}</span>
          </div>
          <div className="mt-4 flex justify-between border-t border-line pt-4 font-medium">
            <span>Total</span>
            <span>{formatPriceCents(displayedTotal)}</span>
          </div>
        </div>
      </div>
    </Container>
  );
}
