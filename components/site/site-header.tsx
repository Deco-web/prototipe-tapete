"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Collection } from "@/lib/catalog/types";
import { Container } from "@/components/ui/container";
import { CartIndicator } from "@/components/site/cart-indicator";
import { AccountIndicator } from "@/components/site/account-indicator";
import { SearchPanel } from "@/components/site/search-panel";
import { SearchIcon } from "@/components/ui/search-icon";

export function SiteHeader({ collections }: { collections: Collection[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  function toggleSearch() {
    setSearchOpen((v) => !v);
    setMobileOpen(false);
  }

  function toggleMobileMenu() {
    setMobileOpen((v) => !v);
    setSearchOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-charcoal text-white">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="shrink-0">
          <Image
            src="/brand/logo.png"
            alt="Tapetes São Carlos"
            width={587}
            height={430}
            priority
            className="h-12 w-auto rounded-lg sm:h-14"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-sm text-white/80">
          <div className="group relative py-8">
            <button className="cursor-pointer transition-colors hover:text-brand-green-light">
              Coleções
            </button>
            <div className="invisible absolute left-1/2 top-full w-[560px] -translate-x-1/2 translate-y-1 rounded-2xl border border-line bg-paper p-6 text-ink opacity-0 shadow-xl shadow-ink/10 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                {collections.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/colecoes/${c.slug}`}
                    className="rounded-lg px-3 py-2 hover:bg-charcoal/5"
                  >
                    <span className="block font-medium">{c.name}</span>
                    <span className="block text-xs text-ink/60">{c.tagline}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/empresa" className="transition-colors hover:text-brand-green-light">
            Empresa
          </Link>

          <div className="group relative py-8">
            <button className="cursor-pointer transition-colors hover:text-brand-green-light">
              Onde Comprar
            </button>
            <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-1 rounded-2xl border border-line bg-paper p-3 text-ink opacity-0 shadow-xl shadow-ink/10 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <Link href="/colecoes/basico" className="block rounded-lg px-3 py-2 hover:bg-charcoal/5">
                Compre online
              </Link>
              <a
                href="https://tsclb2b.tapetessaocarlos.com.br/b2b/view/index/index.php"
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg px-3 py-2 hover:bg-charcoal/5"
              >
                Portal do Lojista
              </a>
              <a
                href="https://tsclmaximus.tapetessaocarlos.com.br/main.php"
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg px-3 py-2 hover:bg-charcoal/5"
              >
                Portal do Representante
              </a>
            </div>
          </div>

          <Link href="/contato" className="transition-colors hover:text-brand-green-light">
            Contato
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-5 text-white/80">
          <button
            aria-label={searchOpen ? "Fechar busca" : "Buscar"}
            onClick={toggleSearch}
            className="transition-colors hover:text-brand-green-light cursor-pointer"
          >
            <SearchIcon className="h-5 w-5" />
          </button>
          <AccountIndicator />
          <CartIndicator />
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <button
            aria-label={searchOpen ? "Fechar busca" : "Buscar"}
            onClick={toggleSearch}
            className="p-2 text-white"
          >
            <SearchIcon className="h-5 w-5" />
          </button>
          <button
            className="inline-flex flex-col gap-1.5 p-2"
            aria-label="Abrir menu"
            onClick={toggleMobileMenu}
          >
            <span className="h-px w-6 bg-white" />
            <span className="h-px w-6 bg-white" />
            <span className="h-px w-6 bg-white" />
          </button>
        </div>
      </Container>

      {searchOpen && <SearchPanel onNavigate={() => setSearchOpen(false)} />}

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-charcoal">
          <Container className="flex flex-col gap-1 py-4 text-sm text-white/80">
            <span className="px-3 py-2 text-xs uppercase tracking-widest text-white/40">
              Coleções
            </span>
            {collections.map((c) => (
              <Link
                key={c.slug}
                href={`/colecoes/${c.slug}`}
                className="rounded-lg px-3 py-2 hover:bg-white/10 hover:text-white"
                onClick={() => setMobileOpen(false)}
              >
                {c.name}
              </Link>
            ))}
            <div className="my-2 h-px bg-white/10" />
            <Link
              href="/empresa"
              className="rounded-lg px-3 py-2 hover:bg-white/10 hover:text-white"
              onClick={() => setMobileOpen(false)}
            >
              Empresa
            </Link>
            <Link
              href="/contato"
              className="rounded-lg px-3 py-2 hover:bg-white/10 hover:text-white"
              onClick={() => setMobileOpen(false)}
            >
              Contato
            </Link>
            <div className="my-2 h-px bg-white/10" />
            <div
              className="flex items-center justify-between px-3 py-2"
              onClick={() => setMobileOpen(false)}
            >
              <AccountIndicator />
              <CartIndicator />
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
