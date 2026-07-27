"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function CadastroPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await signIn("credentials", {
      name,
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Não foi possível criar sua conta. A senha precisa ter 4+ caracteres.");
      return;
    }

    router.push("/checkout");
    router.refresh();
  }

  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-3xl">Criar conta</h1>
        <p className="mt-2 text-sm text-ink/60">
          Leva menos de um minuto — só o essencial para acompanhar seu pedido.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm">
            Nome
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
              placeholder="Seu nome"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            E-mail
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
              placeholder="voce@email.com"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Senha
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
              placeholder="••••••••"
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <Button type="submit" disabled={loading} className="mt-2 w-full">
            {loading ? "Criando conta…" : "Criar conta"}
          </Button>

          <p className="text-center text-sm text-ink/60">
            Já tem conta?{" "}
            <Link href="/login" className="text-brand-green hover:underline">
              Entrar
            </Link>
          </p>
        </form>
      </div>
    </Container>
  );
}
