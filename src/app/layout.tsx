import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import { ErrorBoundary } from "@/components/error-boundary";
import "./globals.css";

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bedrijfsfitness Nederland — Sport Venues",
  description: "Find your favourite sports venue on the map and in a list.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${josefinSans.variable} antialiased`}>
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  );
}
