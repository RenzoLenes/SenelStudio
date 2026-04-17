import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SenelStudio — Software e IA a medida para empresas peruanas",
  description:
    "Estudio peruano de desarrollo de software e inteligencia artificial. Automatizamos procesos manuales y construimos productos a medida. Cuenta Clara + soluciones para tu empresa.",
  metadataBase: new URL("https://senelstudio.com"),
  openGraph: {
    title: "SenelStudio — Software e IA a medida",
    description:
      "Automatizamos lo que hoy te toma horas. Estudio peruano de software e IA.",
    type: "website",
    locale: "es_PE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
