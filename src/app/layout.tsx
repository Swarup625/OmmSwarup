import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";

import BackgroundGlow from "@/components/BackgroundGlow";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Omm Swarup — Research & Systems Portfolio",
  description:
    "Undergraduate Researcher & Systems Developer at NIT Rourkela & IIT Madras. Wireless & Semantic Communication, Edge AI, IoT, Digital Twins, and Quantum ML.",
  keywords: [
    "Omm Swarup",
    "NIT Rourkela",
    "IIT Madras",
    "Semantic Communication",
    "Edge AI",
    "IoT",
    "5G MEC",
    "LoRa",
    "Quantum Machine Learning",
    "Digital Twin",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#06090F] text-slate-100 selection:bg-cyan-400/25 selection:text-cyan-100">
        <BackgroundGlow />
        <Navbar />
        <CommandPalette />
        <main className="relative z-10 min-h-[calc(100vh-140px)] pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
