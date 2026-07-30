import { Container } from "@/components/ui/container";
import { getPageContent } from "@/lib/content";

export default async function ContatoPage() {
  const content = await getPageContent("contato");

  return (
    <Container className="py-20 sm:py-28">
      <div className="max-w-xl">
        <p className="text-sm uppercase tracking-widest text-brand-green">{content.eyebrow}</p>
        <h1 className="mt-2 font-display text-4xl">Contato</h1>
        <p className="mt-4 text-ink/70">{content.intro}</p>

        <dl className="mt-10 space-y-6 text-sm">
          <div>
            <dt className="text-ink/50">Endereço</dt>
            <dd className="mt-1">{content.endereco}</dd>
          </div>
          <div>
            <dt className="text-ink/50">E-mail</dt>
            <dd className="mt-1">
              <a href={`mailto:${content.email}`} className="text-brand-green hover:underline">
                {content.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-ink/50">Telefone</dt>
            <dd className="mt-1">
              <a href={content.telefoneHref} className="text-brand-green hover:underline">
                {content.telefone}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </Container>
  );
}
