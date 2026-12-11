import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import GalleryClient from "@/components/GalleryClient";
import {
  buildBreadcrumbSchema,
  buildGallerySchema,
  buildSpeakableWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/gallery" },
  title: "Gallery",
  description:
    "Explore photography from The Garden Ikoyi — The Glasshouse, The Astro Turf, The Deck, The Cabana, signature dishes, and botanical cocktails in Ikoyi, Lagos.",
  openGraph: {
    title: "Photo Gallery | The Garden Ikoyi",
    description:
      "Inside The Garden Ikoyi: venue spaces, sunlit lawns, plated dishes, and botanical cocktails at No. 8 Bayo Kuku Road, Ikoyi.",
    url: "/gallery",
    images: [{ url: "/images/space-8.jpg", alt: "The Garden Ikoyi Gallery" }],
  },
};

export default function GalleryPage() {
  const gallerySchema = buildGallerySchema();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ]);
  const pageSchema = buildSpeakableWebPageSchema({
    path: "/gallery",
    name: "The Garden Ikoyi Photo Gallery",
    description:
      "Photography of our four spaces, culinary dishes, and botanical cocktails at No. 8 Bayo Kuku Road, Ikoyi, Lagos.",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <PageBanner
        kicker="Visual Diary"
        title="Inside The Garden"
        subtitle="A curated glimpse into our spaces, sunlit lawns, twilight gatherings, plated dishes, and botanical cocktails at No. 8 Bayo Kuku Road."
        image="/images/space-8.jpg"
        imageAlt="Twilight lighting and atmosphere at The Garden Ikoyi"
      />
      <GalleryClient />
    </>
  );
}
