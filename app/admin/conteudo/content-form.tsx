"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { FormField, fieldInputClass } from "@/components/admin/form-field";
import { ImageUpload } from "@/components/admin/image-upload";
import type { ContentField } from "@/lib/content/schemas";
import type { ContentFormState } from "./actions";

export function ContentForm({
  action,
  fields,
  defaultValues,
}: {
  action: (state: ContentFormState, formData: FormData) => Promise<ContentFormState>;
  fields: ContentField[];
  defaultValues: Record<string, string>;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  // Mesmo motivo dos outros formulários do admin: campos controlados para
  // sobreviver ao reset automático do form após a Server Action.
  const [values, setValues] = useState<Record<string, string>>(defaultValues);

  return (
    <form action={formAction} className="mt-8 flex max-w-2xl flex-col gap-4">
      {fields.map((field) => (
        <FormField key={field.name} label={field.label} errors={state?.errors?.[field.name]}>
          {field.type === "image" ? (
            <ImageUpload name={field.name} initialUrl={values[field.name]} />
          ) : field.type === "textarea" ? (
            <textarea
              name={field.name}
              rows={4}
              value={values[field.name] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
              className={fieldInputClass}
            />
          ) : (
            <input
              name={field.name}
              value={values[field.name] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
              className={fieldInputClass}
            />
          )}
        </FormField>
      ))}

      <Button type="submit" disabled={pending} className="mt-2 w-fit">
        {pending ? "Salvando…" : "Salvar"}
      </Button>
    </form>
  );
}
