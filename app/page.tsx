import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { ProductGrid } from "@/components/catalog/product-grid";
import { getCollections, getFeaturedProducts } from "@/lib/catalog";
import { getPageContent } from "@/lib/content";

export default async function Home() {
  const [featured, collections, content] = await Promise.all([
    getFeaturedProducts(4),
    getCollections(),
    getPageContent("home"),
  ]);

  return (
    <div>
      <section className="relative flex h-[85vh] min-h-[560px] items-end overflow-hidden bg-charcoal text-white">
        <Image
          src={content.heroImageUrl}
          alt="Tapete em ambiente de sala"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/10" />
        <Container className="relative pb-16 pt-32 sm:pb-24">
          <p className="text-sm uppercase tracking-[0.3em] text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
            {content.heroEyebrow}
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight sm:text-6xl">
            {content.heroTitle}
          </h1>
          <p className="mt-6 max-w-md text-white/70">{content.heroSubtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/colecoes/design-signature">Ver Design Signature</ButtonLink>
            <ButtonLink href="/colecoes/basico" variant="outline-light">
              Explorar coleções
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-widest text-brand-green">Novidades</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl">
                As peças mais desejadas
              </h2>
            </div>
            <Link href="/colecoes/design" className="hidden text-sm text-ink/60 hover:text-brand-green sm:block">
              Ver coleção Design →
            </Link>
          </div>
          <div className="mt-10">
            <ProductGrid products={featured} />
          </div>
        </Container>
      </section>

      <section className="bg-charcoal py-24 text-white">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-video overflow-hidden rounded-2xl lg:aspect-auto">
            <Image
              src={content.aboutImageUrl}
              alt="Tecelagem Tapetes São Carlos"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm uppercase tracking-widest text-brand-green-light">
              {content.aboutEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">{content.aboutTitle}</h2>
            <p className="mt-6 text-white/70">{content.aboutParagraph1}</p>
            <p className="mt-4 text-white/70">{content.aboutParagraph2}</p>
            <ButtonLink href="/empresa" variant="outline-light" className="mt-8 w-fit">
              Saiba mais
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-xl">
            <p className="text-sm uppercase tracking-widest text-brand-green">Coleções</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">
              Uma coleção para cada ambiente
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {collections.map((c) => (
              <Link
                key={c.slug}
                href={`/colecoes/${c.slug}`}
                className="group flex flex-col justify-between rounded-2xl bg-charcoal/[0.06] p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-charcoal hover:shadow-lg hover:shadow-charcoal/20"
              >
                <span className="font-display text-lg text-ink transition-colors duration-300 group-hover:text-white">
                  {c.name}
                </span>
                <span className="mt-6 flex items-center gap-1 text-xs text-ink/50 transition-colors duration-300 group-hover:text-brand-green-light">
                  Ver peças
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
