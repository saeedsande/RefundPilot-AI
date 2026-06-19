import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RefundPilot AI",
  description: "AI Customer Support Agent",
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