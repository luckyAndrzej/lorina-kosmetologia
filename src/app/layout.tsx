import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lorina Daszczyk Kosmetologia Estetyczna | Wrocław",
  description:
    "Ekskluzywne zabiegi kosmetologii estetycznej we Wrocławiu. Mezoterapia, RF mikroigłowa, Skin Glow i więcej. Zarezerwuj wizytę na Booksy.",
  keywords: [
    "kosmetologia estetyczna",
    "Wrocław",
    "mezoterapia",
    "Skin Glow",
    "Lorina Daszczyk",
  ],
  openGraph: {
    title: "Lorina Daszczyk Kosmetologia Estetyczna",
    description:
      "Odkryj naturalne piękno swojej skóry. Ekskluzywne zabiegi we Wrocławiu.",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
