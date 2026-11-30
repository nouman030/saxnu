import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk, Syncopate } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { GridOverlay } from "@/components/layout/GridOverlay";
import "./globals.css";

const syncopate = Syncopate({
  variable: "--font-syncopate",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const reckoner = localFont({
  src: [
    { path: "./fonts/Reckoner.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Reckoner_Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-monolith",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "SAXNU — Precision. Engineered Quietly.",
  description:
    "Precision-engineered obsidian workstations built from a single block of anodized alloy. Zero thermal compromise, 22 hours unplugged.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syncopate.variable} ${reckoner.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="bg-obsidian text-primary selection:bg-crimson selection:text-primary">
        <GridOverlay />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
