"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { SearchIcon } from "@/components/ui/search-icon";
import type { Product } from "@/lib/catalog/types";
import { getStartingPriceCents } from "@/lib/catalog/pure";
import { formatPriceCents } from "@/lib/pricing";

type SearchResult = Product & { collectionName: string };

export function SearchPanel({ onNavigate }: { onNavigate: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length === 0) {
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(trimmed)}`, { signal: controller.signal })
        .then((res) => res.json())
        .then((data) => setResults(data.results ?? []))
        .catch((err) => {
          if (err.name !== "AbortError") console.error(err);
        });
    }, 250);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query]);

  return (
    <div className="border-t border-white/10 bg-charcoal py-4">
      <Container>
        <div className="flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2.5">
          <SearchIcon className="h-4 w-4 shrink-0 text-white/50" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por tapete, coleção ou cor…"
            className="w-full bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
          />
        </div>

        {query.trim().length > 0 && (
          <div className="mt-3 max-h-96 overflow-y-auto rounded-2xl border border-line bg-paper p-2 text-ink shadow-xl shadow-ink/10">
            {results.length === 0 ? (
              <p className="px-3 py-4 text-sm text-ink/50">
                Nenhum resultado para “{query}”.
              </p>
            ) : (
              results.map((p) => (
                <Link
                  key={p.id}
                  href={`/produto/${p.slug}`}
                  onClick={onNavigate}
                  className="flex items-center gap-3 rounded-xl p-2 hover:bg-charcoal/5"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-charcoal/5">
                    <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{p.name}</p>
                    <p className="truncate text-xs text-ink/50">{p.collectionName}</p>
                  </div>
                  <p className="shrink-0 text-xs text-ink/60">
                    {formatPriceCents(getStartingPriceCents(p))}
                  </p>
                </Link>
              ))
            )}
          </div>
        )}
      </Container>
    </div>
  );
}
