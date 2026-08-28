import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Toyline Archive — Museum Digital Perkembangan Mainan",
  description: "Jelajahi evolusi mainan dari batu dan kayu hingga pixel dan robot. Arsip kuratorial 3000 SM hingga 2026."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bowlby+One+SC&family=DM+Sans:wght@600;700;800&family=Syne:wght@700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
