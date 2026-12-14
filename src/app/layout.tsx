import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { themeInitScript } from "@/lib/theme";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Ridho Muhammad Dafi | Fullstack & AI Developer",
  description:
    "Portfolio of Ridho Muhammad Dafi, a Fullstack & AI Developer focused on AI agents, local LLM deployment, on-premise healthcare systems, and modern web applications.",
  keywords: [
    "Fullstack Developer",
    "AI Developer",
    "AI Engineer",
    "Next.js Developer",
    "TypeScript",
    "PostgreSQL",
    "Local LLM",
    "Ollama",
    "VoltAgent",
    "RAG",
    "AI Agent",
    "Portfolio"
  ],
  openGraph: {
    title: "Ridho Muhammad Dafi | Fullstack & AI Developer",
    description:
      "Portfolio of Ridho Muhammad Dafi, a Fullstack & AI Developer focused on AI agents, local LLM deployment, on-premise healthcare systems, and modern web applications.",
    type: "website",
    // Placeholder values preserved from main; replace once the canonical domain is confirmed.
    url: "https://example.com",
    images: ["https://example.com/og-image.png"]
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // The theme script sets `class` before hydration, so a mismatch on <html> is expected.
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
