"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

export function ConfirmDeleteButton({
  action,
  confirmLabel = "Confirmar exclusão?",
}: {
  action: () => Promise<{ message?: string } | void>;
  confirmLabel?: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!confirming) {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
      return;
    }

    setConfirming(false);
    startTransition(async () => {
      const result = await action();
      if (result?.message) {
        toast.error(result.message);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className={
        confirming
          ? "text-red-600 hover:underline"
          : "text-ink/50 hover:text-red-600 hover:underline"
      }
    >
      {isPending ? "Excluindo…" : confirming ? confirmLabel : "Excluir"}
    </button>
  );
}
