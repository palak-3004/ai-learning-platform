import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrepAI - AI Personalized Learning",
  description:
    "An AI-powered personalized learning platform for students.",
  manifest: "/manifest.json",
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