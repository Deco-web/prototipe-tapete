import Image from "next/image";
import { Container } from "@/components/ui/container";
import { getPageContent } from "@/lib/content";

export default async function EmpresaPage() {
  const content = await getPageContent("empresa");

  return (
    <div>
      <section className="relative flex h-[50vh] min-h-[380px] items-end bg-charcoal text-white">
        <Image
          src={content.heroImageUrl}
          alt="Tecelagem Tapetes São Carlos"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
        <Container className="relative pb-16">
          <p className="text-sm uppercase tracking-widest text-brand-green-light">
            {content.heroEyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">
            Sobre a empresa
          </h1>
        </Container>
      </section>

      <section className="py-20">
        <Container className="max-w-3xl">
          <h2 className="font-display text-3xl">{content.headline}</h2>
          <p className="mt-6 text-lg text-ink/70">{content.paragraph1}</p>
          <p className="mt-6 text-ink/70">{content.paragraph2}</p>
          <p className="mt-6 text-ink/70">{content.paragraph3}</p>

          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-4">
            <div>
              <dt className="text-xs uppercase tracking-widest text-ink/50">Fundação</dt>
              <dd className="mt-2 font-display text-2xl">1951</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-ink/50">Gerações</dt>
              <dd className="mt-2 font-display text-2xl">3</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-ink/50">Sede</dt>
              <dd className="mt-2 font-display text-2xl">São Carlos/SP</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-ink/50">Coleções</dt>
              <dd className="mt-2 font-display text-2xl">10</dd>
            </div>
          </dl>
        </Container>
      </section>
    </div>
  );
}
