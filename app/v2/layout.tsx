import type { Metadata } from "next";
import { Italiana, Mulish } from "next/font/google";
import "./v2.css";

// Italiana ships one weight (400) and no italic; v2.css sets font-synthesis: none.
const italiana = Italiana({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});
const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Firenze, together | Your Florence trip",
  description:
    "Four days, four travellers, one beautiful city. Your complete Florence itinerary, food guide, maps and bookings for 4-7 September 2026.",
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`voyage ${italiana.variable} ${mulish.variable}`}>
      {children}
    </div>
  );
}
