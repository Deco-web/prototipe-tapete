import Link from "next/link";
import { PAGE_LABELS, PAGE_PATHS, type PageKey } from "@/lib/content/schemas";

const PAGE_KEYS: PageKey[] = ["home", "empresa", "contato"];

export default function AdminContentPage() {
  return (
    <div>
      <h1 className="font-display text-3xl">Conteúdo do site</h1>
      <p className="mt-2 text-ink/60">
        Edite os textos e imagens das páginas institucionais sem mexer em código.
      </p>

      <div className="mt-8 flex flex-col gap-3">
        {PAGE_KEYS.map((key) => (
          <Link
            key={key}
            href={`/admin/conteudo/${key}`}
            className="flex items-center justify-between rounded-2xl border border-line p-6 transition-colors hover:border-brand-green"
          >
            <div>
              <span className="font-display text-lg">{PAGE_LABELS[key]}</span>
              <p className="mt-1 text-sm text-ink/50">{PAGE_PATHS[key]}</p>
            </div>
            <span className="text-brand-green">Editar →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
