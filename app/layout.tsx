import type { Metadata } from "next";
import { LanguageProvider } from "@/lib/LanguageContext";
import "./globals.css";

const description =
  "Ecosistema Relevo Gym & Relevo Nutrición: entreno de fuerza en vivo, progresión, campana Kronno con 60 estudios, comunidad y diario nutricional conectado (USDA/INCAP). Flutter, Node.js/TypeScript y PostgreSQL.";

export const metadata: Metadata = {
  title: "Relevo Gym & Nutrición — Fuerza y nutrición conectados",
  description,
  alternates: {
    canonical: "https://relevo.webtrader.trade/",
  },
  icons: {
    icon: "/logo-gym.png",
    apple: "/logo-gym.png",
  },
  openGraph: {
    type: "website",
    url: "https://relevo.webtrader.trade/",
    title: "Relevo Gym & Nutrición — Fuerza y nutrición conectados",
    description,
    images: ["https://relevo.webtrader.trade/logo-gym.png"],
    locale: "es_ES",
  },
  twitter: {
    card: "summary",
    title: "Relevo Gym & Nutrición — Fuerza y nutrición conectados",
    description:
      "Ecosistema de entrenamiento en grupo y diario nutricional conectado con Kronno.",
    images: ["https://relevo.webtrader.trade/logo-gym.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <noscript>
          <style>{`.reveal-item{opacity:1!important;transform:none!important;}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Relevo",
              applicationCategory: "HealthApplication",
              operatingSystem: "Android",
              description,
              url: "https://relevo.webtrader.trade/",
              image: "https://relevo.webtrader.trade/logo-gym.png",
              author: {
                "@type": "Person",
                name: "Airan Bracamonte",
                url: "https://airanbracamonte.vercel.app/",
              },
            }),
          }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
