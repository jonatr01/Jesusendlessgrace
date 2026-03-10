import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jesusendlessgrace.com"),
  title: {
    default: "Jesus Endless Grace | Experience God's Unconditional Love",
    template: "%s | Jesus Endless Grace",
  },
  description:
    "Discover the hope and peace found in Jesus Christ. Join our community for prayer, devotionals, and spiritual growth. You are loved beyond measure.",
  keywords: [
    "Jesus",
    "Christian",
    "Faith",
    "Prayer",
    "Devotional",
    "Gospel",
    "Grace",
    "Hope",
    "Healing",
    "Spiritual Growth",
  ],
  authors: [{ name: "Jesus Endless Grace" }],
  creator: "Jesus Endless Grace",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jesusendlessgrace.com",
    siteName: "Jesus Endless Grace",
    title: "Jesus Endless Grace | Experience God's Unconditional Love",
    description:
      "Discover the hope and peace found in Jesus Christ. Join our community for prayer, devotionals, and spiritual growth.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Jesus Endless Grace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jesus Endless Grace | Experience God's Unconditional Love",
    description:
      "Discover the hope and peace found in Jesus Christ. Join our community for prayer, devotionals, and spiritual growth.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import { Providers } from "@/components/Providers";

// ... (existing metadata remains at the top)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} antialiased min-h-screen relative`}>
        <Providers>
          {children}
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://jesusendlessgrace.com/#organization",
                  "name": "Jesus Endless Grace",
                  "url": "https://jesusendlessgrace.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://jesusendlessgrace.com/logo.png",
                    "width": 112,
                    "height": 112
                  },
                  "sameAs": [
                    "https://twitter.com/jesusendlessgrace",
                    "https://instagram.com/jesusendlessgrace"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://jesusendlessgrace.com/#website",
                  "url": "https://jesusendlessgrace.com",
                  "name": "Jesus Endless Grace",
                  "description": "Experience Jesus' endless grace through prayer, scripture, and community.",
                  "publisher": {
                    "@id": "https://jesusendlessgrace.com/#organization"
                  },
                  "inLanguage": "en-US"
                }
              ]
            })
          }}
        />
      </body>
    </html>
  );
}
