"use client";

import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { deleteProduct } from "./actions";

export function DeleteProductButton({ id, name }: { id: string; name: string }) {
  return <ConfirmDeleteButton action={() => deleteProduct(id)} confirmLabel={`Excluir "${name}"?`} />;
}
