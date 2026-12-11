import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy Policy",
  description: "Privacy policy for The Garden Ikoyi.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        kicker="Legal"
        title="Privacy Policy"
        subtitle="How The Garden Ikoyi handles reservation enquiries and visitor contact details."
        image="/images/space-9.jpg"
        imageAlt="The Garden Ikoyi foliage"
      />
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-muted">
          <div className="space-y-3">
            <h2 className="font-display text-3xl text-ink">
              1. Information We Collect
            </h2>
            <p>
              When you submit a table reservation or private event enquiry on
              this website, we collect only the details you provide—such as your
              name, email address, phone number, preferred date, party size, and
              event notes—solely to respond to and coordinate your booking.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-3xl text-ink">
              2. How We Use Your Details
            </h2>
            <p>
              Your contact information is used strictly by our hospitality and
              events team to confirm reservations, answer questions, or provide
              requested event proposals. We do not sell or rent guest data to
              third parties.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-3xl text-ink">3. Contact Us</h2>
            <p>
              For any privacy questions or requests regarding your information,
              please contact us at{" "}
              <a
                href={`mailto:${SITE_INFO.contact.email}`}
                className="text-canopy underline"
              >
                {SITE_INFO.contact.email}
              </a>{" "}
              or call {SITE_INFO.contact.eventsPhone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
