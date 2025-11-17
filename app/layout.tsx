import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Expert em Merchant Center - Soluções de Deturpação",
  description: "Ferramenta especializada para diagnosticar e resolver problemas de deturpação no Google Merchant Center",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
