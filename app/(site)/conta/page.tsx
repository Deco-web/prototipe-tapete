import Link from "next/link";
import { auth } from "@/auth";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export default async function ContaPage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
        <h1 className="font-display text-3xl">Minha conta</h1>
        <p className="text-ink/60">Entre para ver seus pedidos e dados.</p>
        <ButtonLink href="/login">Entrar</ButtonLink>
      </Container>
    );
  }

  return (
    <Container className="py-14 sm:py-20">
      <h1 className="font-display text-4xl">Minha conta</h1>
      <p className="mt-2 text-ink/60">
        {session.user.name} · {session.user.email}
      </p>

      <div className="mt-10 rounded-2xl border border-line p-6">
        <h2 className="font-display text-xl">Pedidos</h2>
        <p className="mt-2 text-sm text-ink/60">
          Você ainda não tem pedidos. Que tal{" "}
          <Link href="/colecoes/basico" className="text-brand-green hover:underline">
            explorar nossas coleções
          </Link>
          ?
        </p>
      </div>
    </Container>
  );
}
