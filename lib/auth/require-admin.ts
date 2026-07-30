import "server-only";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

/**
 * Defesa em profundidade: o proxy.ts já bloqueia /admin/** para quem não é
 * admin, mas Server Actions podem ser invocadas diretamente (POST) sem passar
 * pela rota, então cada action/layout do admin precisa checar de novo aqui.
 */
export async function requireAdmin() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/admin");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/");
  }

  return session;
}
