import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Miracle City Church", description: "Miracle City Church — Vandalia, OH" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
