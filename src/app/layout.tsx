import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SoundEffects } from "@/components/SoundEffects";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://desnis.com"),
  // No canonical here on purpose: a canonical set on the root layout is
  // inherited by every route, so each page would declare the homepage as its
  // canonical and Google would treat them all as homepage duplicates. Each
  // page (including the homepage, in app/page.tsx) sets its own instead.
  // The brand is spelled "Desnis" for search, not "DES/NIS": the slash splits it
  // into two words, so Google never matched the name people actually type.
  title: {
    default: "Desnis - Web Design, Development & SEO Agency",
    template: "Desnis - %s",
  },
  description:
    "Desnis is a hands-on web agency. We design, build and launch custom websites and iOS apps faster with AI, and help you rank on Google and AI search.",
  // No title/description here: Next fills both from each page's own metadata.
  // Setting them made every page share the homepage's social preview text.
  openGraph: {
    url: "./",
    siteName: "Desnis",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // /world-cup primes a --wc-scale custom property on <html> before paint,
      // so the element carries a style attribute the server never rendered.
      suppressHydrationWarning
      className={`${geist.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important}`}</style>
        </noscript>
        {children}
        <SoundEffects />
        <Analytics />
      </body>
    </html>
  );
}
