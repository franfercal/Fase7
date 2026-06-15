import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Carpintería Los Artesanos | Muebles a Medida y Ebanistería en Madrid",
    template: "%s | Carpintería Los Artesanos",
  },
  description: "Carpintería fina y ebanistería a medida. Más de 30 años creando muebles de roble, restauraciones artesanales y estructuras de madera a medida en Madrid.",
  keywords: ["carpintería", "ebanistería", "muebles a medida", "restauración de muebles", "estructuras de madera", "madera maciza", "Madrid"],
  authors: [{ name: "Carpintería Los Artesanos" }],
  openGraph: {
    title: "Carpintería Los Artesanos | Muebles a Medida y Ebanistería",
    description: "Creación artesanal de muebles a medida, restauración de piezas históricas y estructuras de madera. Visita nuestro taller.",
    url: "https://carpinterialosartesanos.com",
    siteName: "Carpintería Los Artesanos",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carpintería Los Artesanos | Muebles a Medida",
    description: "Creación de muebles y restauración de madera fina a medida con diseño contemporáneo.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ScrollProgress />
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
