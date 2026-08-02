import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRITICAL SYSTEM ERROR",
  description: "Totally not a birthday meme website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
