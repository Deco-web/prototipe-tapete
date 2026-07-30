import { config as loadEnv } from "dotenv";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { collections, products } from "../data/products";

// `tsx prisma/seed.ts` roda fora do Next.js, então precisa carregar o .env.local manualmente.
loadEnv({ path: ".env.local" });
loadEnv();

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function seedCollections() {
  for (const c of collections) {
    await prisma.collection.upsert({
      where: { slug: c.slug },
      create: { slug: c.slug, name: c.name, tagline: c.tagline, description: c.description },
      update: { name: c.name, tagline: c.tagline, description: c.description },
    });
  }
  return collections.length;
}

async function seedProducts() {
  let variantCount = 0;
  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      create: {
        id: p.id,
        slug: p.slug,
        name: p.name,
        collectionSlug: p.collection,
        designer: p.designer,
        shortDescription: p.shortDescription,
        description: p.description,
        imageUrl: p.image.src,
      },
      update: {
        name: p.name,
        collectionSlug: p.collection,
        designer: p.designer,
        shortDescription: p.shortDescription,
        description: p.description,
        imageUrl: p.image.src,
      },
    });

    for (const v of p.variants) {
      await prisma.productVariant.upsert({
        where: { id: v.id },
        create: {
          id: v.id,
          productId: p.id,
          size: v.size,
          color: v.color,
          priceCents: v.priceCents,
          stockQty: v.stockQty,
          weightKg: v.weightKg,
          widthCm: v.widthCm,
          heightCm: v.heightCm,
        },
        update: {
          size: v.size,
          color: v.color,
          priceCents: v.priceCents,
          stockQty: v.stockQty,
          weightKg: v.weightKg,
          widthCm: v.widthCm,
          heightCm: v.heightCm,
        },
      });
      variantCount += 1;
    }
  }
  return { productCount: products.length, variantCount };
}

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("ADMIN_EMAIL e ADMIN_PASSWORD são obrigatórios para o seed em produção.");
    }
    console.warn(
      "ADMIN_EMAIL/ADMIN_PASSWORD não definidos — pulando criação do usuário admin (defina-os no .env para criar um).",
    );
    return null;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const admin = await prisma.user.upsert({
    where: { email },
    create: { email, name: "Administrador", passwordHash, role: "ADMIN" },
    update: { passwordHash, role: "ADMIN" },
  });
  return admin.email;
}

async function main() {
  const collectionCount = await seedCollections();
  const { productCount, variantCount } = await seedProducts();
  const adminEmail = await seedAdmin();

  console.log(`Coleções: ${collectionCount}`);
  console.log(`Produtos: ${productCount}`);
  console.log(`Variantes: ${variantCount}`);
  console.log(adminEmail ? `Admin criado/atualizado: ${adminEmail}` : "Nenhum admin criado.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
