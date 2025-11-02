import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calibre - Luxury Watch Marketplace",
  description: "Authenticated luxury watches from verified dealers worldwide. Buy, sell, and track your watch collection with confidence.",
  keywords: ["luxury watches", "watch marketplace", "authenticated watches", "watch dealers", "Rolex", "Patek Philippe", "Audemars Piguet"],
  authors: [{ name: "Calibre" }],
  openGraph: {
    title: "Calibre - Luxury Watch Marketplace",
    description: "Authenticated luxury watches from verified dealers worldwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
