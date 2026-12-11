import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { SITE_INFO } from "@/data/site";
import { buildFaqSchema, buildSpeakableWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "The Garden Ikoyi | Urban Green Space, Dining & Event Venue in Lagos",
  description: SITE_INFO.description,
};

export default function HomePage() {
  const faqSchema = buildFaqSchema();
  const pageSchema = buildSpeakableWebPageSchema({
    path: "/",
    name: "The Garden Ikoyi — Dining, Cocktails & Event Spaces in Ikoyi, Lagos",
    description: SITE_INFO.description,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeClient />
    </>
  );
}
