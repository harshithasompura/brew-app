import type { Metadata } from "next";
import { VT323, Satisfy } from "next/font/google";
import "./globals.css";

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
});

const satisfy = Satisfy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-handwritten",
});

export const metadata: Metadata = {
  title: "🍂🧸🥐☕🍪 Brew DB",
  description: "Coffee drinks from around the world",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${vt323.variable} ${satisfy.variable}`}>
        {children}
      </body>
    </html>
  );
}