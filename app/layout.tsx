import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://gaddyh.dev"),
  title: {
    default: "Gaddy Henquin — Continuous Reliability Engineering",
    template: "%s — Gaddy Henquin",
  },
  description: "Continuous Reliability (CR) for AI systems: production failure discovery, human-grounded quality estimation, full regression testing, and evaluation-driven development.",
  openGraph: {
    title: "Gaddy Henquin — Continuous Reliability Engineering",
    description: "Your AI works today. Mind the drift. Continuous Reliability engineering by Gaddy Henquin.",
    url: "https://gaddyh.dev",
    siteName: "Gaddy Henquin",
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
