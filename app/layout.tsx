import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FITOS - The Ultimate Gym Operating System",
  description:
    "Advanced gym management system for owners, trainers, and trainees. Manage inventory, finances, and workout plans with ease.",
  keywords: [
    "gym management",
    "fitness os",
    "gym owner dashboard",
    "trainer management",
  ],
};

import { Providers } from "@/components/providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
      suppressHydrationWarning
        className={`${outfit.variable} ${jetbrainsMono.variable} font-sans antialiased bg-black text-white`}
      >
        <Providers>
          {children}
          <Toaster position="top-center" richColors />
        </Providers>
      </body>
    </html>
  );
}
