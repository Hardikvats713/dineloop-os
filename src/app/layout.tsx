import type { Metadata } from "next";
import "./globals.css";

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://dineloop.store";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: "DineLoop — Restaurant OS, QR Ordering & WhatsApp Retention",
  description:
    "All-in-one restaurant operating system: GST POS billing, Table QR ordering, Kitchen Display (KDS), and automated WhatsApp retention campaigns.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: appUrl,
    siteName: "DineLoop OS",
    title: "DineLoop — Restaurant OS, QR Ordering & WhatsApp Retention",
    description:
      "Turn walk-in guests into repeat regulars with smart POS billing, Table QR ordering, and automated WhatsApp campaigns.",
  },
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
