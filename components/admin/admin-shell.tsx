"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const NAV = [
  { href: "/admin", label: "Painel", exact: true },
  { href: "/admin/produtos", label: "Produtos" },
  { href: "/admin/colecoes", label: "Coleções" },
  { href: "/admin/pedidos", label: "Pedidos" },
  { href: "/admin/conteudo", label: "Conteúdo do site" },
];

export function AdminShell({
  userName,
  children,
}: {
  userName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-paper text-ink">
      <aside className="flex w-64 shrink-0 flex-col bg-charcoal text-white">
        <div className="px-6 py-6">
          <Link href="/" className="font-display text-lg">
            Tapetes São Carlos
          </Link>
          <p className="mt-1 text-xs uppercase tracking-widest text-white/40">
            Painel administrativo
          </p>
        </div>
        <nav className="flex-1 px-3">
          {NAV.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`mb-1 block rounded-lg px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-brand-green/20 text-brand-green-light"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-white/10 px-6 py-4 text-sm">
          <p className="text-white/60">{userName}</p>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="mt-1 cursor-pointer text-white/40 hover:text-white"
          >
            Sair
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-x-hidden">
        <div className="mx-auto max-w-6xl px-8 py-10">{children}</div>
      </main>
    </div>
  );
}
