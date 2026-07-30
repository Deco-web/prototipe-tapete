import Image from "next/image";
import Link from "next/link";
import type { Collection } from "@/lib/catalog/types";
import { Container } from "@/components/ui/container";

export function SiteFooter({ collections }: { collections: Collection[] }) {
  return (
    <footer className="bg-charcoal text-white/90">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Image
            src="/brand/logo.png"
            alt="Tapetes São Carlos"
            width={587}
            height={430}
            className="h-16 w-auto rounded-lg"
          />
          <p className="mt-6 max-w-sm text-sm text-white/60">
            Há 74 anos tecendo tapetes e carpetes de altíssima qualidade — da
            tecelagem mais antiga e grandiosa do Brasil, direto para a sua casa.
          </p>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-widest text-white/50">Coleções</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {collections.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link href={`/colecoes/${c.slug}`} className="text-white/70 hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-widest text-white/50">Institucional</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/empresa" className="text-white/70 hover:text-white">
                Empresa
              </Link>
            </li>
            <li>
              <Link href="/contato" className="text-white/70 hover:text-white">
                Contato
              </Link>
            </li>
            <li>
              <a
                href="https://tsclb2b.tapetessaocarlos.com.br/b2b/view/index/index.php"
                target="_blank"
                rel="noreferrer"
                className="text-white/70 hover:text-white"
              >
                Portal do Lojista
              </a>
            </li>
            <li>
              <a
                href="https://tsclmaximus.tapetessaocarlos.com.br/main.php"
                target="_blank"
                rel="noreferrer"
                className="text-white/70 hover:text-white"
              >
                Portal do Representante
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col gap-2 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>Tapetes São Carlos LTDA. Todos os direitos reservados.</span>
          <span>Rua Miguel Giometti, 340 — São Carlos/SP</span>
        </Container>
      </div>
    </footer>
  );
}
