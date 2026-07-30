"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { FormField, fieldInputClass } from "@/components/admin/form-field";
import type { CollectionFormState } from "./actions";

export function CollectionForm({
  action,
  defaultValues,
}: {
  action: (state: CollectionFormState, formData: FormData) => Promise<CollectionFormState>;
  defaultValues?: { slug: string; name: string; tagline: string; description: string };
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  // Campos controlados (não `defaultValue`): Server Actions resetam o form
  // nativo do navegador após qualquer submissão, mesmo quando a action
  // retorna erro de validação — com `defaultValue` isso apagaria tudo que
  // a pessoa digitou. Mantendo o valor no estado do React, o conteúdo
  // sobrevive ao reset e o formulário só limpa em caso de sucesso (troca de página).
  const [slug, setSlug] = useState(defaultValues?.slug ?? "");
  const [name, setName] = useState(defaultValues?.name ?? "");
  const [tagline, setTagline] = useState(defaultValues?.tagline ?? "");
  const [description, setDescription] = useState(defaultValues?.description ?? "");

  return (
    <form action={formAction} className="mt-8 flex max-w-xl flex-col gap-4">
      <FormField label="Identificador (slug)" errors={state?.errors?.slug}>
        <input
          name="slug"
          required
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          placeholder="ex: bem-estar"
          className={fieldInputClass}
        />
      </FormField>

      <FormField label="Nome" errors={state?.errors?.name}>
        <input
          name="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={fieldInputClass}
        />
      </FormField>

      <FormField label="Frase de efeito" errors={state?.errors?.tagline}>
        <input
          name="tagline"
          required
          value={tagline}
          onChange={(e) => setTagline(e.target.value)}
          className={fieldInputClass}
        />
      </FormField>

      <FormField label="Descrição" errors={state?.errors?.description}>
        <textarea
          name="description"
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={fieldInputClass}
        />
      </FormField>

      <Button type="submit" disabled={pending} className="mt-2 w-fit">
        {pending ? "Salvando…" : "Salvar"}
      </Button>
    </form>
  );
}
