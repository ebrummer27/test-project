import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ENC Agency — Brand Strategy & Design",
  description:
    "Designing brands that own the room, break the mold, and drive connection.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/*
         * Adobe Fonts (Typekit) — Founders Grotesk + Swear Text
         * Replace XXXXXXXX with your Typekit kit ID.
         * Kit must include:
         *   - founders-grotesk  (headings)
         *   - swear-text        (accent / display / italic moments)
         */}
        <link rel="stylesheet" href="https://use.typekit.net/XXXXXXXX.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
