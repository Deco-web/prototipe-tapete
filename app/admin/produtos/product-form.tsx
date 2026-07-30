"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { FormField, fieldInputClass } from "@/components/admin/form-field";
import { VariantEditor, type VariantDraft } from "@/components/admin/variant-editor";
import { ImageUpload } from "@/components/admin/image-upload";
import type { ProductFormState } from "./actions";

export function ProductForm({
  action,
  collections,
  defaultValues,
}: {
  action: (state: ProductFormState, formData: FormData) => Promise<ProductFormState>;
  collections: { slug: string; name: string }[];
  defaultValues?: {
    name: string;
    slug: string;
    collectionSlug: string;
    designer: string | null;
    shortDescription: string;
    description: string;
    imageUrl: string;
    variants: VariantDraft[];
  };
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  // Campos controlados pelo mesmo motivo do CollectionForm: o reset nativo
  // do form após uma Server Action apagaria tudo que a pessoa digitou caso
  // a validação falhe, se os campos fossem uncontrolled (`defaultValue`).
  const [name, setName] = useState(defaultValues?.name ?? "");
  const [slug, setSlug] = useState(defaultValues?.slug ?? "");
  const [collectionSlug, setCollectionSlug] = useState(defaultValues?.collectionSlug ?? "");
  const [designer, setDesigner] = useState(defaultValues?.designer ?? "");
  const [shortDescription, setShortDescription] = useState(defaultValues?.shortDescription ?? "");
  const [description, setDescription] = useState(defaultValues?.description ?? "");

  return (
    <form action={formAction} className="mt-8 flex max-w-3xl flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Nome" errors={state?.errors?.name}>
          <input
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldInputClass}
          />
        </FormField>

        <FormField label="Identificador (slug)" errors={state?.errors?.slug}>
          <input
            name="slug"
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="ex: essencial"
            className={fieldInputClass}
          />
        </FormField>

        <FormField label="Coleção" errors={state?.errors?.collectionSlug}>
          <select
            name="collectionSlug"
            required
            value={collectionSlug}
            onChange={(e) => setCollectionSlug(e.target.value)}
            className={fieldInputClass}
          >
            <option value="" disabled>
              Selecione…
            </option>
            {collections.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Designer (opcional)" errors={state?.errors?.designer}>
          <input
            name="designer"
            value={designer}
            onChange={(e) => setDesigner(e.target.value)}
            className={fieldInputClass}
          />
        </FormField>
      </div>

      <FormField label="Descrição curta" errors={state?.errors?.shortDescription}>
        <input
          name="shortDescription"
          required
          value={shortDescription}
          onChange={(e) => setShortDescription(e.target.value)}
          className={fieldInputClass}
        />
      </FormField>

      <FormField label="Descrição completa" errors={state?.errors?.description}>
        <textarea
          name="description"
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={fieldInputClass}
        />
      </FormField>

      <FormField label="Imagem" errors={state?.errors?.imageUrl}>
        <ImageUpload name="imageUrl" initialUrl={defaultValues?.imageUrl} />
      </FormField>

      <div>
        <p className="mb-2 text-sm">Variantes (tamanho/cor/preço/estoque)</p>
        <VariantEditor name="variants" initialVariants={defaultValues?.variants ?? []} />
        {state?.errors?.variants?.[0] && (
          <p className="mt-2 text-xs text-red-600">{state.errors.variants[0]}</p>
        )}
      </div>

      <Button type="submit" disabled={pending} className="mt-2 w-fit">
        {pending ? "Salvando…" : "Salvar"}
      </Button>
    </form>
  );
}
