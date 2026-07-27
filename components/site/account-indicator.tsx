"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export function AccountIndicator() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <span className="text-sm opacity-60">…</span>;
  }

  if (session?.user) {
    return (
      <div className="flex items-center gap-3 text-sm">
        <Link href="/conta" className="hover:text-brand-green-light transition-colors">
          {session.user.name ?? "Minha conta"}
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        >
          Sair
        </button>
      </div>
    );
  }

  return (
    <Link href="/login" className="text-sm hover:text-brand-green-light transition-colors">
      Entrar
    </Link>
  );
}
