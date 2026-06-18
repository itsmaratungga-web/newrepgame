import type { Metadata } from "next";
import { Inter } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import AdInjector from "@/components/AdInjector";
import PublicLayout from "@/components/PublicLayout";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "GamePortal - Play Free HTML5 Games Online",
    template: "%s | GamePortal",
  },
  description:
    "Discover hundreds of free browser-based HTML5 games. Play instantly, no downloads or sign-ups required.",
  keywords: [
    "free games",
    "HTML5 games",
    "browser games",
    "online games",
    "play free",
    "no download games",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "GamePortal",
    title: "GamePortal - Play Free HTML5 Games Online",
    description:
      "Discover hundreds of free browser-based HTML5 games. Play instantly, no downloads or sign-ups required.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GamePortal - Play Free HTML5 Games Online",
    description:
      "Discover hundreds of free browser-based HTML5 games. Play instantly, no downloads or sign-ups required.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "GamePortal",
  url: "https://gameportal.vercel.app",
  description:
    "Play free HTML5 games online instantly in your browser. No downloads required.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://gameportal.vercel.app/games?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GamePortal",
  url: "https://gameportal.vercel.app",
  description: "Free HTML5 games platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <AdInjector position="head" />
      </head>
      <body className={inter.className}>
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={organizationJsonLd} />
        <AdInjector position="bodyTop" />
        <AdInjector position="belowHeader" />
        <PublicLayout>{children}</PublicLayout>
        <AdInjector position="beforeFooter" />
        <AdInjector position="footer" />
      </body>
    </html>
  );
}
