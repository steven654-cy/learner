import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dynamic Kicks Nigeria — Shoes for Every Day",
  description:
    "Shop sneakers, corporate shoes, palm slippers, and sandals from Dynamic Kicks. Order in Nigerian naira and confirm your purchase on WhatsApp.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
