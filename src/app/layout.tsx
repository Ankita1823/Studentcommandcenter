import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { BackgroundParticles } from "@/components/BackgroundParticles";

export const metadata: Metadata = {
  title: "Student Command Center",
  description: "Next-generation AI-powered learning operating system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn("min-h-screen bg-[#020617] text-[#f8fafc]")}>
        <BackgroundParticles />
        {children}
        <div className="grain-overlay" />
      </body>
    </html>
  );
}
