import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/ui/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nyhavn Coffee - Modern Scandinavian Coffee",
  description: "Experience modern Scandinavian coffee culture at Nyhavn Coffee. Specialty coffee, cozy ambiance, and Nordic design.",
  keywords: ["coffee", "scandinavian", "specialty coffee", "cafe", "Copenhagen", "Nordic"],
  authors: [{ name: "Nyhavn Coffee" }],
  icons: {
    icon: "/nyhavn-logo.png",
  },
  openGraph: {
    title: "Nyhavn Coffee - Modern Scandinavian Coffee",
    description: "Experience modern Scandinavian coffee culture",
    url: "https://nyhavncoffee.com",
    siteName: "Nyhavn Coffee",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nyhavn Coffee - Modern Scandinavian Coffee",
    description: "Experience modern Scandinavian coffee culture",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground pt-16`}
        suppressHydrationWarning
      >
        <Navbar />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
