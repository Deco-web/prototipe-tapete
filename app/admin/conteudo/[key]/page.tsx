import { notFound } from "next/navigation";
import { getPageContent } from "@/lib/content";
import { PAGE_FIELDS, PAGE_LABELS, type PageKey } from "@/lib/content/schemas";
import { ContentForm } from "../content-form";
import { updatePageContent } from "../actions";

function isPageKey(key: string): key is PageKey {
  return key === "home" || key === "empresa" || key === "contato";
}

export default async function EditContentPage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;

  if (!isPageKey(key)) {
    notFound();
  }

  const content = await getPageContent(key);
  const boundAction = updatePageContent.bind(null, key);

  return (
    <div>
      <h1 className="font-display text-3xl">Editar: {PAGE_LABELS[key]}</h1>
      <ContentForm action={boundAction} fields={PAGE_FIELDS[key]} defaultValues={content} />
    </div>
  );
}
