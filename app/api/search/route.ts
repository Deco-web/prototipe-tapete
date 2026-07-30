import { NextRequest, NextResponse } from "next/server";
import { getCollections, searchProducts } from "@/lib/catalog";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  const [products, collections] = await Promise.all([searchProducts(query), getCollections()]);
  const collectionNameBySlug = new Map(collections.map((c) => [c.slug, c.name]));

  const results = products.slice(0, 6).map((p) => ({
    ...p,
    collectionName: collectionNameBySlug.get(p.collectionSlug) ?? "",
  }));

  return NextResponse.json({ results });
}
