import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://gaddyh.dev"),
  title: {
    default: "Gaddy Heineken — AI Systems Architect & Product Engineer",
    template: "%s — Gaddy Heineken",
  },
  description: "I question assumptions and build what holds up. AI systems architecture, rigorous evaluation, and hands-on product engineering.",
  openGraph: {
    title: "Gaddy Heineken — AI Systems Architect & Product Engineer",
    description: "I question assumptions. I build what holds up.",
    url: "https://gaddyh.dev",
    siteName: "Gaddy Heineken",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
