import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import DesktopOnly from "@/components/ui/DesktopOnly";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Appmotiv OMR Scan AI",
  description: "AI-Powered OMR Scanning & Instant Result Analysis System by Appmotiv",
  icons: { icon: "/favicon.ico" },
  // Tell mobile browsers to render at 1024px (desktop width).
  // This prevents the mobile viewport from kicking in and
  // complements the JS DesktopOnly gate.
  viewport: {
    width: 1024,
    initialScale: 1,
    minimumScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
  // Prevents search engines from indexing this internal tool
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <Providers>
          <DesktopOnly>{children}</DesktopOnly>
        </Providers>
      </body>
    </html>
  );
}
