"use server";

import { z } from "zod";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { prisma } from "@/lib/db/prisma";
import { signIn } from "@/auth";

const RegisterSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo."),
  email: z.email("Informe um e-mail válido.").trim(),
  password: z.string().min(8, "A senha precisa ter pelo menos 8 caracteres."),
});

export type RegisterState =
  | { status: "idle" }
  | {
      status: "error";
      errors?: { name?: string[]; email?: string[]; password?: string[] };
      message?: string;
    }
  | { status: "success" };

export async function registerUser(
  _prevState: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const parsed = RegisterSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { status: "error", errors: parsed.error.flatten().fieldErrors };
  }

  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { status: "error", errors: { email: ["Já existe uma conta com este e-mail."] } };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  // role nunca vem do formulário — todo cadastro público é sempre CUSTOMER.
  await prisma.user.create({
    data: { name, email, passwordHash, role: "CUSTOMER" },
  });

  try {
    await signIn("credentials", { email, password, redirect: false });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        status: "error",
        message: "Conta criada, mas não foi possível entrar automaticamente. Tente fazer login.",
      };
    }
    throw error;
  }

  return { status: "success" };
}
