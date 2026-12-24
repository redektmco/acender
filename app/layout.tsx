import type { Metadata, Viewport } from "next";
import Script from "next/script";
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

/** Contêineres do Google Tag Manager, separados por vírgula. Podem ser trocados pela variável NEXT_PUBLIC_GTM_ID na Vercel. */
const GTM_IDS = (process.env.NEXT_PUBLIC_GTM_ID || "GTM-5C66CGQF,GTM-PNKJ9TRT")
  .split(",")
  .map((id) => id.trim())
  .filter(Boolean);

export const viewport: Viewport = {
  themeColor: "#003366",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        {GTM_IDS.map((id) => (
          <Script key={id} id={`gtm-${id}`} strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`}
          </Script>
        ))}
      </head>
      <body>
        {GTM_IDS.map((id) => (
          <noscript key={id}>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${id}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
          </noscript>
        ))}
        {children}
      </body>
    </html>
  );
}
