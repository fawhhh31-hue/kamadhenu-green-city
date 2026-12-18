import type { Metadata } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  DM_Sans,
  Manrope,
} from "next/font/google";
import "./globals.css";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { AiChatWidget } from "@/components/layout/AiChatWidget";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kamadhenu Green City | Architectural & Nature-Inspired Luxury Real Estate",
  description:
    "Discover thoughtfully selected residences, exceptional architecture and properties that inspire a better way of living.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${dmSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F0E6] text-[#292720] font-sans">
        {children}
        <AiChatWidget />
        <WhatsAppButton />
      </body>
    </html>
  );
}
