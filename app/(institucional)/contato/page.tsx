import { Container } from "@/components/ui/container";

export default function ContatoPage() {
  return (
    <Container className="py-20 sm:py-28">
      <div className="max-w-xl">
        <p className="text-sm uppercase tracking-widest text-brand-green">Fale conosco</p>
        <h1 className="mt-2 font-display text-4xl">Contato</h1>
        <p className="mt-4 text-ink/70">
          Dúvidas sobre um pedido, uma coleção ou um projeto personalizado?
          Fale com a nossa equipe.
        </p>

        <dl className="mt-10 space-y-6 text-sm">
          <div>
            <dt className="text-ink/50">Endereço</dt>
            <dd className="mt-1">Rua Miguel Giometti, 340 — São Carlos/SP</dd>
          </div>
          <div>
            <dt className="text-ink/50">E-mail</dt>
            <dd className="mt-1">
              <a href="mailto:sac@tapetessaocarlos.com.br" className="text-brand-green hover:underline">
                sac@tapetessaocarlos.com.br
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-ink/50">Telefone</dt>
            <dd className="mt-1">
              <a href="tel:+551633624000" className="text-brand-green hover:underline">
                (16) 3362-4000
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </Container>
  );
}
