import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Oswald } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Somm Select | Caja mensual de vino y maridaje en Temuco",
  description:
    "Reserva tu primera caja Somm Select: botella seleccionada, maridaje gourmet regional y cata guiada por QR. Lanzamiento en Temuco por $39.990.",
  keywords: [
    "Somm Select",
    "Temuco",
    "suscripción gastronómica",
    "sommelier",
    "vino",
    "Araucanía",
    "club de cata",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-CL"
      className={`${cormorant.variable} ${manrope.variable} ${oswald.variable} scroll-smooth antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
