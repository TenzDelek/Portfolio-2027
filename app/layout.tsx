import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site, siteUrl } from "./lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.role}`,
    // Child pages set a bare title; this frames it.
    template: `%s — ${site.name}`,
  },
  description: site.bio,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    site.name,
    "design engineer",
    "software engineer",
    "portfolio",
    "WeBuddhist",
    "Tibetan",
    "Next.js",
    "React",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    // No `images` key here on purpose — app/opengraph-image.jpg only gets
    // picked up when this level leaves openGraph.images unset.
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.bio,
    url: siteUrl,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    creator: site.twitterHandle,
    site: site.twitterHandle,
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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-gray-200 text-gray-1200">{children}</body>
    </html>
  );
}
