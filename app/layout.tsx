import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://acender.vercel.app"),
  title: "ACENDER | Energia solar por assinatura para empresas da Bahia",
  description:
    "Sua empresa pode pagar até 20% menos na conta de energia, sem obra e sem investimento. Créditos de energia solar das usinas da ACENDER direto na sua conta da Coelba. Simule em 1 minuto.",
  applicationName: "ACENDER",
  openGraph: {
    title: "Sua empresa pode pagar até 20% menos na conta de energia",
    description: "Energia solar por assinatura para empresas da Bahia. Sem obra, sem investimento, sem fidelidade.",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/img/usina-estradas-2000.webp", width: 2000, height: 1498, alt: "Usina solar vista do alto" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#003366",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
