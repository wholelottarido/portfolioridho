import { CursorSyntaxTrail } from "@/components/motion/HeadingMotion";
import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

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
    url: "https://example.com",
    images: ["https://example.com/og-image.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a><Navbar /><CursorSyntaxTrail/>
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
