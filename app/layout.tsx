import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VIC Menu | Restaurant POS & Growth Platform",
  description: "One connected restaurant platform for POS, direct online ordering, staff tools, guest feedback, and business insights.",
  openGraph: {
    title: "VIC Menu | Restaurant POS & Growth Platform",
    description: "One system for the whole restaurant. Orders, staff, guests, and growth—connected.",
    type: "website",
    images: ["https://serviz-pos-redesign.aaron0731.chatgpt.site/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "VIC Menu | Restaurant POS & Growth Platform",
    description: "One system for the whole restaurant. Orders, staff, guests, and growth—connected.",
    images: ["https://serviz-pos-redesign.aaron0731.chatgpt.site/og.png"],
  },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
