import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DineLoop — Restaurant OS, QR Ordering & WhatsApp Retention",
  description: "Turn walk-in cafe guests into repeat regulars with table QR opt-ins and automated WhatsApp campaigns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        {children}
      </body>
    </html>
  );
}
