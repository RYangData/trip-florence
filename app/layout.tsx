import type { Metadata } from "next";
import { Fraunces, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/lang";
import { Fresco } from "@/components/Fresco";
import { MusicPlayer } from "@/components/MusicPlayer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Firenze 2026 — a Florentine escape",
  description:
    "A Renaissance trip companion for Florence, Fri 4 → Mon 7 Sept 2026 — for Richard, Tessie, Uncle Peter & Auntie Hope. Itinerary, trip map, top sights & food.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${fraunces.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <Fresco />
        <LanguageProvider>{children}</LanguageProvider>
        <MusicPlayer />
      </body>
    </html>
  );
}
