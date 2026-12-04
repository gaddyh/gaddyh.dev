import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://gaddyh.dev"),
  title: {
    default: "Gaddy Henquin — AI Reliability & Evaluation Engineer",
    template: "%s — Gaddy Henquin",
  },
  description: "Independent AI reliability audits, evaluation engineering, AI-built code reviews, and LLM cost optimization.",
  openGraph: {
    title: "Gaddy Henquin — AI Reliability & Evaluation Engineer",
    description: "Your AI works. But can you trust it? Independent AI engineering by Gaddy Henquin.",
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
