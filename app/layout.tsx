import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Viral Video Generator - AI-Powered Faceless YouTube Videos",
  description: "Create viral videos for your faceless YouTube channel with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-purple-900 via-black to-blue-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
