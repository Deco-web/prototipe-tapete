import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Prisma 7 exige um driver adapter explícito (ver node_modules/.prisma/client
// index.d.ts: "A driver adapter is required unless you connect through Prisma
// Accelerate"). @prisma/adapter-pg fala o protocolo padrão do Postgres —
// funciona tanto com o Postgres local de desenvolvimento quanto com Neon
// (ou qualquer outro Postgres gerenciado) em produção.
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
