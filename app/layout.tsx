import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://hestiaquinna.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hestia Quinna — Exploring the Universe, One Question at a Time",
    template: "%s · Hestia Quinna",
  },
  description:
    "The digital scientific identity of Hestia Quinna. An immersive cosmic journey through physics, astronomy, and artificial intelligence — research, olympiads, a science journal, and the road ahead.",
  keywords: [
    "Hestia Quinna",
    "physics",
    "astronomy",
    "artificial intelligence",
    "IOAA",
    "olympiad",
    "research portfolio",
    "scrollytelling",
  ],
  authors: [{ name: "Hestia Quinna" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Hestia Quinna — Exploring the Universe, One Question at a Time",
    description:
      "An immersive cosmic journey through physics, astronomy, and artificial intelligence.",
    siteName: "Hestia Quinna",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hestia Quinna — Exploring the Universe",
    description:
      "An immersive cosmic journey through physics, astronomy, and artificial intelligence.",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#03040c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
