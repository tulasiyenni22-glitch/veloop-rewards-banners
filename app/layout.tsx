import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VELOOP Rewards Banners",
  description: "Premium earning, swapping and reward redemption experiences by VELOOP.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
