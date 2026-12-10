import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Il sentiero dell'anima",
    template: "%s | Il sentiero dell'anima",
  },
  description: "Un viaggio verso la consapevolezza. Spiritualità, astrologia, cosmologia e natura.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
