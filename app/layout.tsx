import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Barbearia Individual",
  description: "Gestão SaaS para barbearias individuais"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
