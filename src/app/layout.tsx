import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dynamic Kicks Nigeria — Shoes for Every Day",
    template: "%s · Dynamic Kicks",
  },
  description:
    "Shop sneakers, corporate shoes, palm slippers, and sandals from Dynamic Kicks. Order in Nigerian naira and confirm your purchase on WhatsApp.",
  keywords: [
    "Dynamic Kicks",
    "sneakers Nigeria",
    "corporate shoes",
    "palm slippers",
    "sandals",
    "buy shoes online Nigeria",
  ],
  openGraph: {
    type: "website",
    siteName: "Dynamic Kicks",
    title: "Dynamic Kicks Nigeria — Shoes for Every Day",
    description:
      "Sneakers, corporate shoes, palm slippers and sandals. Order in naira and confirm on WhatsApp.",
    images: [{ url: "/images/dynamic-kicks-hero.jpg", width: 1600, height: 900, alt: "Dynamic Kicks" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dynamic Kicks Nigeria — Shoes for Every Day",
    description:
      "Sneakers, corporate shoes, palm slippers and sandals. Order in naira and confirm on WhatsApp.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
