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
  creator: "Hestia Quinna",
  publisher: "Hestia Quinna",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in the Netlify build env to the
  // token from Google Search Console (Settings → Ownership verification →
  // HTML tag) so Google can confirm ownership and start indexing.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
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

// Structured data helps Google understand who/what the site is about and can
// surface a richer result (knowledge panel, sitelinks search box).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Hestia Quinna",
      url: SITE_URL,
      description:
        "Student and researcher exploring physics, astronomy, and artificial intelligence.",
      knowsAbout: [
        "Physics",
        "Astronomy",
        "Astrophysics",
        "Artificial Intelligence",
        "Astronomy Olympiad",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Hestia Quinna",
      description:
        "The digital scientific identity of Hestia Quinna — an immersive cosmic journey through physics, astronomy, and artificial intelligence.",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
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
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
