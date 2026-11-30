import type { Metadata } from "next";
import {
  Anton,
  DM_Sans,
  Manrope,
  Outfit,
  Oxanium,
  Playfair_Display_SC,
  Poppins,
} from "next/font/google";

import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit-var",
  display: "swap",
});

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium-var",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope-var",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans-var",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins-var",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton-var",
  display: "swap",
});

const playfair = Playfair_Display_SC({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair-var",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CipherMuteX — Your Gateway to Digital Realm",
    template: "%s | CipherMuteX",
  },
  description:
    "From first impression to final conversion, we build digital experiences that attract attention, create engagement, and move your business forward.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${oxanium.variable} ${manrope.variable} ${dmSans.variable} ${poppins.variable} ${anton.variable} ${playfair.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
