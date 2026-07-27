import Image from "next/image";
import { Container } from "@/components/ui/container";

export default function EmpresaPage() {
  return (
    <div>
      <section className="relative flex h-[50vh] min-h-[380px] items-end bg-charcoal text-white">
        <Image
          src="https://www.tapetessaocarlos.com.br/wp-content/uploads/2026/02/Artesania_1718__Jade_200x300_Amb.png"
          alt="Tecelagem Tapetes São Carlos"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
        <Container className="relative pb-16">
          <p className="text-sm uppercase tracking-widest text-brand-green-light">
            Pioneirismo desde sempre
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">
            Sobre a empresa
          </h1>
        </Container>
      </section>

      <section className="py-20">
        <Container className="max-w-3xl">
          <h2 className="font-display text-3xl">
            Há 74 anos, tecemos mais que fios. Tecemos histórias, vidas e sonhos.
          </h2>
          <p className="mt-6 text-lg text-ink/70">
            Somos tradição, mas sempre pulsamos com a vitalidade de quem carrega
            a alma jovem.
          </p>
          <p className="mt-6 text-ink/70">
            Três gerações entrelaçadas em um único propósito: entregar o melhor
            que o mundo dos teares pode oferecer. Nossa trajetória é marcada por
            capítulos gloriosos, representados pelos logos que traduziram cada
            grande momento. Mas, em todos eles, um ponto em comum: a busca
            incansável pela excelência. Foi essa dedicação que nos fez a
            tecelagem mais antiga e grandiosa do Brasil. Não apenas pioneiros,
            mas visionários.
          </p>
          <p className="mt-6 text-ink/70">
            2025. Um novo capítulo. Um novo logo. Uma nova São Carlos. E o
            verde que nos veste é mais que uma cor: é um manifesto.
          </p>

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
