export interface ShippingOption {
  id: string;
  label: string;
  etaDays: string;
  priceCents: number;
}

export function calculateShipping(totalWeightKg: number): ShippingOption[] {
  const base = 1990 + Math.round(totalWeightKg * 350);
  return [
    {
      id: "economico",
      label: "Transportadora Econômica",
      etaDays: "7 a 12 dias úteis",
      priceCents: base,
    },
    {
      id: "expresso",
      label: "Transportadora Expressa",
      etaDays: "3 a 5 dias úteis",
      priceCents: Math.round(base * 1.8),
    },
  ];
}
