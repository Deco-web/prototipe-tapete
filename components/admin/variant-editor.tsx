"use client";

import { useState } from "react";
import { fieldInputClass } from "@/components/admin/form-field";

export interface VariantDraft {
  id?: string;
  size: string;
  color: string;
  priceCents: number;
  stockQty: number;
  weightKg: number;
  widthCm: number;
  heightCm: number;
}

// Estado interno do editor guarda tudo como string (o que a pessoa está
// digitando) em vez de números derivados — um input controlado que
// recalcula um número a cada tecla perde o "." decimal no meio da digitação
// (ex: "499." vira 499 e reexibe "499", apagando o ponto). A conversão para
// número só acontece ao montar o formulário (serialized) e ao carregar os
// valores iniciais, nunca durante a digitação.
interface VariantRow {
  id?: string;
  size: string;
  color: string;
  priceReais: string;
  stockQty: string;
  weightKg: string;
  widthCm: string;
  heightCm: string;
}

function emptyRow(): VariantRow {
  return { size: "", color: "", priceReais: "", stockQty: "", weightKg: "", widthCm: "", heightCm: "" };
}

function draftToRow(v: VariantDraft): VariantRow {
  return {
    id: v.id,
    size: v.size,
    color: v.color,
    priceReais: (v.priceCents / 100).toFixed(2),
    stockQty: String(v.stockQty),
    weightKg: String(v.weightKg),
    widthCm: String(v.widthCm),
    heightCm: String(v.heightCm),
  };
}

function parseNumber(value: string) {
  const n = parseFloat(value.replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

function rowToDraft(row: VariantRow): VariantDraft {
  return {
    id: row.id,
    size: row.size,
    color: row.color,
    priceCents: Math.round(parseNumber(row.priceReais) * 100),
    stockQty: Math.round(parseNumber(row.stockQty)),
    weightKg: parseNumber(row.weightKg),
    widthCm: Math.round(parseNumber(row.widthCm)),
    heightCm: Math.round(parseNumber(row.heightCm)),
  };
}

export function VariantEditor({
  name,
  initialVariants,
}: {
  name: string;
  initialVariants: VariantDraft[];
}) {
  const [rows, setRows] = useState<VariantRow[]>(
    initialVariants.length > 0 ? initialVariants.map(draftToRow) : [emptyRow()],
  );

  function update(index: number, patch: Partial<VariantRow>) {
    setRows((rs) => rs.map((r, i) => (i === index ? { ...r, ...patch } : r)));
  }

  const serialized = JSON.stringify(rows.map(rowToDraft));

  return (
    <div className="flex flex-col gap-4">
      <input type="hidden" name={name} value={serialized} />

      {rows.map((v, i) => (
        <div key={i} className="grid grid-cols-2 gap-3 rounded-xl border border-line p-4 sm:grid-cols-4">
          <label className="col-span-2 flex flex-col gap-1 text-xs text-ink/60 sm:col-span-1">
            Tamanho
            <input
              value={v.size}
              onChange={(e) => update(i, { size: e.target.value })}
              placeholder="1,50 x 2,00m"
              className={fieldInputClass}
            />
          </label>
          <label className="col-span-2 flex flex-col gap-1 text-xs text-ink/60 sm:col-span-1">
            Cor
            <input
              value={v.color}
              onChange={(e) => update(i, { color: e.target.value })}
              className={fieldInputClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-ink/60">
            Preço (R$)
            <input
              type="text"
              inputMode="decimal"
              value={v.priceReais}
              onChange={(e) => update(i, { priceReais: e.target.value })}
              placeholder="0.00"
              className={fieldInputClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-ink/60">
            Estoque
            <input
              type="text"
              inputMode="numeric"
              value={v.stockQty}
              onChange={(e) => update(i, { stockQty: e.target.value })}
              className={fieldInputClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-ink/60">
            Largura (cm)
            <input
              type="text"
              inputMode="numeric"
              value={v.widthCm}
              onChange={(e) => update(i, { widthCm: e.target.value })}
              className={fieldInputClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-ink/60">
            Altura (cm)
            <input
              type="text"
              inputMode="numeric"
              value={v.heightCm}
              onChange={(e) => update(i, { heightCm: e.target.value })}
              className={fieldInputClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-ink/60">
            Peso (kg)
            <input
              type="text"
              inputMode="decimal"
              value={v.weightKg}
              onChange={(e) => update(i, { weightKg: e.target.value })}
              className={fieldInputClass}
            />
          </label>
          <div className="flex items-end">
            <button
              type="button"
              onClick={() => setRows((rs) => rs.filter((_, idx) => idx !== i))}
              disabled={rows.length === 1}
              className="text-xs text-red-600 hover:underline disabled:cursor-not-allowed disabled:opacity-40"
            >
              Remover variante
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => setRows((rs) => [...rs, emptyRow()])}
        className="w-fit rounded-full border border-line px-4 py-2 text-sm hover:border-ink/40"
      >
        + Adicionar variante
      </button>
    </div>
  );
}
