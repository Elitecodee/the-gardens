import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import MenuClient from "@/components/MenuClient";
import {
  buildBreadcrumbSchema,
  buildMenuSchema,
  buildSpeakableWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/menu" },
  title: "Food & Drink Menu",
  description:
    "Explore the complete food and drink menu at The Garden Ikoyi in Lagos — breakfast, garden starters, Nigerian mains, pastas, pizzas, open-flame grills, suya, signature cocktails, wines, and spirits with Naira pricing.",
  openGraph: {
    title: "Food & Drink Menu | The Garden Ikoyi",
    description:
      "Full dining, open-flame grill, suya, coffee, cocktail, wine, and spirits menu at No. 8 Bayo Kuku Road, Ikoyi, Lagos.",
    url: "/menu",
    images: [{ url: "/images/dish-4.jpg", alt: "The Garden Ikoyi Menu" }],
  },
};

export default function MenuPage() {
  const menuSchema = buildMenuSchema();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
  ]);
  const pageSchema = buildSpeakableWebPageSchema({
    path: "/menu",
    name: "The Garden Ikoyi Food & Drink Menu",
    description:
      "Full menu and Naira pricing for breakfast, starters, mains, pasta, pizza, open-flame platters, suya, cocktails, mocktails, wines, and spirits.",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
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
        kicker="Culinary & Bar"
        title="Food & Drink Menu"
        subtitle="From hearty Nigerian and continental breakfasts to open-flame platters, coastal pastas, botanical cocktails, and curated cellar selections."
        image="/images/dish-4.jpg"
        imageAlt="Signature grilled dishes at The Garden Ikoyi"
      />
      <MenuClient />
    </>
  );
}
