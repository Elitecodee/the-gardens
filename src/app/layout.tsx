import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import BotanicalLoader from "@/components/BotanicalLoader";
import { SITE_INFO } from "@/data/site";
import { buildGlobalGraphSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "The Garden Ikoyi | Urban Green Space, Dining & Event Venue in Lagos",
    template: "%s | The Garden Ikoyi",
  },
  description: SITE_INFO.description,
  applicationName: SITE_INFO.name,
  authors: [{ name: SITE_INFO.name, url: SITE_INFO.url }],
  creator: SITE_INFO.name,
  publisher: SITE_INFO.name,
  category: "Restaurant & Event Venue",
  other: {
    "geo.region": "NG-LA",
    "geo.placename": "Ikoyi, Lagos",
    "geo.position": "6.4531;3.4375",
    ICBM: "6.4531, 3.4375",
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
  keywords: [
    "The Garden Ikoyi",
    "Ikoyi restaurant Lagos",
    "Bayo Kuku Road Ikoyi",
    "RF Gardens Lagos",
    "event venue Ikoyi",
    "outdoor dining Lagos",
    "The Glasshouse Ikoyi",
    "cocktails Ikoyi",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_INFO.url,
    siteName: SITE_INFO.name,
    title: "The Garden Ikoyi | Urban Green Space, Dining & Event Venue in Lagos",
    description: SITE_INFO.description,
    images: [
      {
        url: "/images/space-1.jpg",
        width: 1600,
        height: 1067,
        alt: "The Garden Ikoyi — Lush Outdoor Dining & Event Space in Ikoyi, Lagos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Garden Ikoyi | Urban Green Space & Dining in Lagos",
    description: SITE_INFO.description,
    images: ["/images/space-1.jpg"],
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

const jsonLd = buildGlobalGraphSchema();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Viaoda+Libre&display=swap"
          rel="stylesheet"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="The Garden Ikoyi — LLM Concise Summary"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="The Garden Ikoyi — LLM Complete Fact & Menu Reference"
        />
      </head>
      <body className="min-h-screen w-full bg-ivory text-ink antialiased overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-canopy focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <BotanicalLoader />
        <SmoothScroll />

        <div className="relative flex min-h-screen w-full flex-col bg-ivory">
          <Navbar />
          <main id="main-content" className="flex-1 w-full">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
