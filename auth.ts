import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        name: { label: "Nome", type: "text" },
        email: { label: "E-mail", type: "email" },
        password: { label: "Senha", type: "password" },
      },
      // Autenticação simulada da Fase 1 (demo): qualquer e-mail + senha
      // com 4+ caracteres autentica. Sem banco de dados por trás ainda —
      // o objetivo aqui é validar o fluxo (login obrigatório no checkout),
      // não emitir credenciais reais. Troca por verificação real na Fase 2.
      authorize(credentials) {
        const email = typeof credentials?.email === "string" ? credentials.email : undefined;
        const password =
          typeof credentials?.password === "string" ? credentials.password : undefined;
        const name = typeof credentials?.name === "string" ? credentials.name : undefined;

        if (!email || !password || password.length < 4) {
          return null;
        }

        return {
          id: email,
          email,
          name: name && name.trim().length > 0 ? name : email.split("@")[0],
        };
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: { strategy: "jwt" },
  trustHost: true,
});
