import type React from "react";
import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { AppWrapper } from "@/components/app-wrapper";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "Made with App Studio",
  description:
    "مُعلِم Craftsman - find verified local craftsmen and emergency services near you.",
    generator: 'v0.app'
};

export const viewport: Viewport = {
  themeColor: "#1e5f6e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <body className={`${cairo.variable} font-sans antialiased`}>
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
