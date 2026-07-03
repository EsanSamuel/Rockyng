import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rockyng Enterprises | Premium eCommerce Landing Page",
  description: "Rockyng Enterprises is a customer-first premium shopping experience with curated products, fast delivery, and effortless service.",
  openGraph: {
    title: "Rockyng Enterprises",
    description: "A premium eCommerce landing page built for customer-focused commerce.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#020714] text-slate-100">{children}</body>
    </html>
  );
}
