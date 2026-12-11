import { Suspense } from "react";
import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ReservationsClient from "@/components/ReservationsClient";
import { buildBreadcrumbSchema, buildSpeakableWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/reservations" },
  title: "Reservations & Private Events",
  description:
    "Reserve a table or enquire about hosting a wedding, gala, corporate event, or private dinner at The Garden Ikoyi — No. 8 Bayo Kuku Road, Ikoyi, Lagos. Call +234 812 423 0942.",
  openGraph: {
    title: "Reservations & Private Events | The Garden Ikoyi",
    description:
      "Book a dining table or private event space (The Glasshouse, The Astro Turf, The Deck, The Cabana) in Ikoyi, Lagos.",
    url: "/reservations",
    images: [{ url: "/images/space-7.jpg", alt: "The Garden Ikoyi Reservations" }],
  },
};

export default function ReservationsPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Reservations", path: "/reservations" },
  ]);
  const pageSchema = buildSpeakableWebPageSchema({
    path: "/reservations",
    name: "Reservations & Private Events at The Garden Ikoyi",
    description:
      "Book a dining table or enquire about private events at No. 8 Bayo Kuku Road, Ikoyi, Lagos.",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <PageBanner
        kicker="Reservations & Events"
        title="Make a Reservation"
        subtitle="Book a table beneath the trees or enquire about hosting your wedding, gala, corporate gathering, or private dinner in one of our four signature spaces."
        image="/images/space-7.jpg"
        imageAlt="Intimate evening seating at The Garden Ikoyi"
      />
      <Suspense
        fallback={
          <div className="bg-ivory py-24 text-center text-sm text-muted">
            Loading reservation desk...
          </div>
        }
      >
        <ReservationsClient />
      </Suspense>
    </>
  );
}
