import type { Metadata } from "next";
import { Gabarito } from "next/font/google";
import EnTete from "@/components/EnTete";
import "./globals.css";

// Police variable : toutes les graisses de 400 à 900 sont disponibles
const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Matière Sonore",
  description: "Un carnet d'immersions sonores par Marc Charton",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${gabarito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <EnTete />
        {children}
      </body>
    </html>
  );
}
