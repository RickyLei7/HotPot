import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { DiningAssistant } from "./dining-assistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://centrestjhotpot.ca"),
  title: "Japanese Hot Pot in Calgary | $28.99 AYCE at Centre Street",
  description:
    "All-you-can-eat hot pot in Calgary for $28.99 per person. Choose one of 15 broths for your own pot, or try a $19.99 personal set. See the menu and book online.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-CA": "/",
      "zh-Hant-CA": "/zh-hant/",
      "x-default": "/",
    },
  },
  openGraph: {
    title: "Japanese Hot Pot in Calgary | $28.99 AYCE at Centre Street",
    description:
      "All-you-can-eat hot pot in Calgary for $28.99 per person. Choose one of 15 broths for your own pot, or try a $19.99 personal set. See the menu and book online.",
    url: "https://centrestjhotpot.ca/",
    siteName: "Centre Street Japanese HotPot",
    images: ["/assets/dish-sukiyaki.webp"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Japanese Hot Pot in Calgary | $28.99 AYCE at Centre Street",
    description:
      "All-you-can-eat hot pot in Calgary for $28.99 per person. Choose one of 15 broths for your own pot, or try a $19.99 personal set. See the menu and book online.",
    images: ["/assets/dish-sukiyaki.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script src="/language-routes.js?v=20260813-bilingual" strategy="afterInteractive" />
        <Script src="/site-events.js?v=20261211-menu-booking" strategy="afterInteractive" />
        {children}
        <DiningAssistant />
        <a className="reserve-sticky reserve-sticky-book" href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>
          Book Online
        </a>
        <a className="reserve-sticky reserve-sticky-phone" href="tel:+14034553188" aria-label="Call (403) 455-3188">
          Call
        </a>
      </body>
    </html>
  );
}
