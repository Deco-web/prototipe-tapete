"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { registerUser, type RegisterState } from "./actions";

export default function CadastroPage() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState<RegisterState, FormData>(registerUser, {
    status: "idle",
  });

  useEffect(() => {
    if (state.status === "success") {
      router.push("/checkout");
      router.refresh();
    }
  }, [state, router]);

  const errors = state.status === "error" ? state.errors : undefined;
  const message = state.status === "error" ? state.message : undefined;

  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-3xl">Criar conta</h1>
        <p className="mt-2 text-sm text-ink/60">
          Leva menos de um minuto — só o essencial para acompanhar seu pedido.
        </p>

        <form action={formAction} className="mt-8 flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm">
            Nome
            <input
              type="text"
              name="name"
              required
              className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
              placeholder="Seu nome"
            />
          </label>
          {errors?.name && <p className="text-sm text-red-600">{errors.name[0]}</p>}

          <label className="flex flex-col gap-2 text-sm">
            E-mail
            <input
              type="email"
              name="email"
              required
              className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
              placeholder="voce@email.com"
            />
          </label>
          {errors?.email && <p className="text-sm text-red-600">{errors.email[0]}</p>}

          <label className="flex flex-col gap-2 text-sm">
            Senha
            <input
              type="password"
              name="password"
              required
              className="rounded-xl border border-line px-4 py-3 outline-none focus:border-brand-green"
              placeholder="Mínimo 8 caracteres"
            />
          </label>
          {errors?.password && <p className="text-sm text-red-600">{errors.password[0]}</p>}

          {message && <p className="text-sm text-red-600">{message}</p>}

          <Button type="submit" disabled={pending} className="mt-2 w-full">
            {pending ? "Criando conta…" : "Criar conta"}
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
