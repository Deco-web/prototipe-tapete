"use client";

import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { deleteCollection } from "./actions";

export function DeleteCollectionButton({ slug, name }: { slug: string; name: string }) {
  return (
    <ConfirmDeleteButton
      action={() => deleteCollection(slug)}
      confirmLabel={`Excluir "${name}"?`}
    />
  );
}
