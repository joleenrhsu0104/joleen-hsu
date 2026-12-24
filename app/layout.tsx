import type { Metadata } from "next";
import {
  Instrument_Sans,
  B612_Mono,
  Zalando_Sans_SemiExpanded,
} from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ScrollUpNav from "./components/ScrollUpNav";
import "./globals.css";

// Fraunces (OFL) — variable font with weight + optical-size axes, served
// from app/fraunces. Declared at a single weight of 200 (Extra Light): the
// descriptor clamps the wght axis, so any font-weight a component asks for
// still renders Extra Light. Optical size follows font-size automatically.
const fraunces = localFont({
  variable: "--font-serif",
  src: [
    { path: "./fraunces/Fraunces-opsz-normal.woff2", weight: "200", style: "normal" },
    { path: "./fraunces/Fraunces-opsz-italic.woff2", weight: "200", style: "italic" },
  ],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const b612Mono = B612_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

// Used only for the JOLEEN.DESIGN wordmark logo across every page.
// Zalando Sans SemiExpanded is a slightly wider variant of Zalando
// Sans — gives the wordmark a distinctive stretched-uppercase
// character that reads as a mark rather than as body text.
const zalandoSans = Zalando_Sans_SemiExpanded({
  variable: "--font-zalando",
  subsets: ["latin"],
  weight: ["400", "500"],
  // Silences the "Failed to find font override values for
  // `Zalando Sans SemiExpanded`" warning at dev-server startup.
  // Next.js's font-metrics DB doesn't have entries for this
  // less-common font, so it can't generate an auto-adjusted
  // fallback — turning that off is fine since the wordmark
  // is a fixed-size logo where CLS isn't a concern.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Joleen Hsu — Staff Product Designer",
  description:
    "Joleen Hsu is a Staff Product Designer building consumer products in health & wellness.",
  // metadataBase is what Next.js uses to resolve relative URLs in the
  // openGraph + twitter blocks (so `/opengraph-image` becomes an
  // absolute https://joleen.design/opengraph-image when crawled).
  metadataBase: new URL("https://joleen.design"),
  openGraph: {
    title: "Joleen Hsu — Staff Product Designer",
    description:
      "Joleen Hsu is a Staff Product Designer building consumer products in health & wellness.",
    url: "https://joleen.design",
    siteName: "Joleen Hsu",
    type: "website",
    // The image URL itself is auto-injected by Next.js from
    // app/opengraph-image.tsx — no explicit `images` field needed here.
  },
  twitter: {
    // summary_large_image is the layout that renders the OG image as
    // the big preview card (not the small thumbnail).
    card: "summary_large_image",
    title: "Joleen Hsu — Staff Product Designer",
    description:
      "Joleen Hsu is a Staff Product Designer building consumer products in health & wellness.",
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
      className={`${fraunces.variable} ${instrumentSans.variable} ${b612Mono.variable} ${zalandoSans.variable} antialiased`}
    >
      <body>
        {/* Fixed nav that reveals on scroll-up, hides on scroll-
            down or at the top of the page (where the in-page nav
            in OpeningSequence / other pages' own headers is
            already visible). */}
        <ScrollUpNav />
        {children}
        {/* Vercel Analytics + Speed Insights — auto-report page
            views and Core Web Vitals to the Vercel dashboard.
            Both are privacy-friendly (no cookies, no PII). */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
