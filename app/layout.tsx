import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Providers } from "@/components/providers";
import { getCollections } from "@/lib/catalog";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tapetes São Carlos — Tapetes e Carpetes de Autor",
  description:
    "Há 74 anos tecendo tapetes e carpetes de altíssima qualidade. Compre online, direto da tecelagem mais antiga do Brasil.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const collections = await getCollections();

  return (
    <html lang="pt-BR" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <Providers>
          <SiteHeader collections={collections} />
          <main className="flex-1">{children}</main>
          <SiteFooter collections={collections} />
        </Providers>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--color-charcoal)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.1)",
            },
            classNames: { success: "!border-l-4 !border-l-[var(--color-green)]" },
          }}
        />
      </body>
    </html>
  );
}
