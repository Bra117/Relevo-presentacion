import type { Metadata } from "next";

const description =
  "Relevo Nutrición: compañera nutricional offline-first conectada a Relevo Gym. Calculadora Mifflin-St Jeor, 41+ alimentos Latam/USDA (INN/INCAP), hidratación y Kronno.";

export const metadata: Metadata = {
  title: "Relevo Nutrición — Diario nutricional conectado a Relevo Gym",
  description,
  alternates: {
    canonical: "https://relevo.webtrader.trade/nutricion/",
  },
  icons: {
    icon: "/logo-nutricion.png",
    apple: "/logo-nutricion.png",
  },
  openGraph: {
    type: "website",
    url: "https://relevo.webtrader.trade/nutricion/",
    title: "Relevo Nutrición — Diario nutricional conectado a Relevo Gym",
    description,
    images: ["https://relevo.webtrader.trade/logo-nutricion.png"],
    locale: "es_ES",
  },
  twitter: {
    card: "summary",
    title: "Relevo Nutrición — Diario nutricional conectado a Relevo Gym",
    description,
    images: ["https://relevo.webtrader.trade/logo-nutricion.png"],
  },
};

export default function NutricionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
