import type { Metadata } from "next";
import { Orbitron, Space_Grotesk } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "POLA RUSH — Attract or Repel",
  description:
    "Attract or Repel! Master N & S polarities in a high-speed neon arcade game by Kyounghoon Han / Opolo.",
  metadataBase: new URL("https://pola-rush-web.vercel.app"),
  openGraph: {
    title: "POLA RUSH",
    description:
      "A fast-paced neon arcade game powered by magnetic forces.",
    images: ["/feature.png"],
  },
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
