import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Next.js convention: variáveis locais/secretas ficam em .env.local (não versionado).
loadEnv({ path: ".env.local" });
loadEnv();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Migrate/introspect precisam de conexão direta (não-pooled).
    // O PrismaClient em runtime usa DATABASE_URL (pooled) via adapter, ver lib/db/prisma.ts.
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  },
});
