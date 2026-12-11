import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms & Conditions",
  description: "Terms and conditions for dining and events at The Garden Ikoyi.",
};

export default function TermsPage() {
  return (
    <>
      <PageBanner
        kicker="Legal"
        title="Terms & Conditions"
        subtitle="General dining, menu pricing, and private event guidelines at The Garden Ikoyi."
        image="/images/space-10.jpg"
        imageAlt="The Garden Ikoyi grounds"
      />
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-muted">
          <div className="space-y-3">
            <h2 className="font-display text-3xl text-ink">
              1. Menu Pricing & Taxes
            </h2>
            <p>
              All food and beverage prices displayed on our website are quoted
              in Nigerian Naira (₦) and are exclusive of VAT, Consumption Tax,
              and Service Charge. Seasonal availability and pricing may be
              updated at the venue’s discretion.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-3xl text-ink">
              2. Reservations & Private Events
            </h2>
            <p>
              Table reservations and private space enquiries (The Glasshouse,
              The Astro Turf, The Deck, and The Cabana) are confirmed once
              acknowledged by our hospitality team via phone, WhatsApp, or
              email. Private event bookings may require a deposit and signed
              venue agreement.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-3xl text-ink">3. Contact</h2>
            <p>
              The Garden Ikoyi · {SITE_INFO.address.full}. Enquiries:{" "}
              <a
                href={`mailto:${SITE_INFO.contact.email}`}
                className="text-canopy underline"
              >
                {SITE_INFO.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
