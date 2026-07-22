import "./globals.css";

import Navbar from "@/components/Navbar";
import BackgroundGlow from "@/components/BackgroundGlow";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Omm Swarup",
  description: "AI • Robotics • Embedded Systems • Research",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">

        <BackgroundGlow />

        <Navbar />

        <main className="relative z-10 pt-24">
          {children}
        </main>

      </body>
    </html>
  );
}