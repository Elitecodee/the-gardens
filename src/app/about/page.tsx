import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import FaqAccordion from "@/components/FaqAccordion";
import { VENUE_SPACES } from "@/data/site";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSpeakableWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Us & Our Spaces",
  description:
    "Discover the story of The Garden Ikoyi by RF Gardens, our vision, and our four versatile event and dining spaces: The Glasshouse (up to 500 guests), The Astro Turf, The Deck, and The Cabana.",
  openGraph: {
    title: "About The Garden Ikoyi & Our Four Event Spaces",
    description:
      "Explore The Glasshouse, The Astro Turf, The Deck, and The Cabana at No. 8 Bayo Kuku Road, Ikoyi, Lagos.",
    url: "/about",
    images: [{ url: "/images/space-3.jpg", alt: "The Garden Ikoyi spaces" }],
  },
};

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);
  const faqSchema = buildFaqSchema();
  const pageSchema = buildSpeakableWebPageSchema({
    path: "/about",
    name: "About The Garden Ikoyi & Venue Spaces",
    description:
      "Story, vision, and four customizable event and dining spaces at No. 8 Bayo Kuku Road, Ikoyi, Lagos.",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageBanner
        kicker="About The Garden"
        title="An Urban Green Space in the Heart of Ikoyi"
        subtitle="Created by RF Gardens (RGF), The Garden Ikoyi brings people together beneath mature trees for refined dining, restorative moments, and unforgettable celebrations."
        image="/images/space-3.jpg"
        imageAlt="The Garden Ikoyi lush courtyard and urban green space"
      />

      {/* Heritage & Vision */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="editorial-kicker text-brass">Our Garden & Vision</p>
              <h2 className="font-display text-4xl sm:text-5xl font-light leading-[1.08] text-ink">
                Hospitality Rooted in Nature &{" "}
                <span className="italic text-moss">Connection</span>
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Welcome to RF Gardens—a premier hospitality destination created
                by the RGF, dedicated to crafting exceptional dining and event
                experiences. Nestled at No. 8 Bayo Kuku Road in Ikoyi, Lagos,
                The Garden offers a tranquil escape from the city’s pace while
                remaining effortlessly accessible.
              </p>
              <p className="text-base leading-relaxed text-muted">
                At RF Gardens, we believe in the power of bringing people
                together. Whether it’s a grand celebration, an intimate dinner,
                a creative gathering, or a corporate conference, our spaces are
                designed to adapt seamlessly so your vision comes to life.
              </p>
              <div className="rounded-2xl border border-ink/10 bg-sand/70 p-6">
                <p className="editorial-kicker text-brass text-[10px]">
                  How It Started
                </p>
                <p className="font-display text-2xl italic text-canopy mt-2 leading-snug">
                  “Seven dishes. Six drinks. That’s what we started with. Our
                  offerings have grown a lot since then, but our commitment to
                  perfection remains.”
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-ink/10">
                  <Image
                    src="/images/space-2.jpg"
                    alt="Lush flora and pathways at The Garden Ikoyi"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] translate-y-6 overflow-hidden rounded-2xl border border-ink/10">
                  <Image
                    src="/images/space-6.jpg"
                    alt="Outdoor hospitality seating at The Garden Ikoyi"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Four Spaces */}
      <section id="spaces" className="bg-sand/55 py-20 sm:py-28 border-y border-ink/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl space-y-3 mb-14 lg:mb-20">
            <p className="editorial-kicker text-brass">Our Spaces</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-ink leading-[1.06]">
              Designed to Adapt to{" "}
              <span className="italic text-moss">Every Occasion</span>
            </h2>
            <p className="text-base text-muted leading-relaxed">
              RF Gardens boasts four beautifully designed spaces, each with its
              own distinct atmosphere, architecture, and functionality.
            </p>
          </Reveal>

          <div className="space-y-14 lg:space-y-20">
            {VENUE_SPACES.map((space, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal
                  key={space.id}
                  className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center"
                >
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-ink/10 shadow-[0_18px_45px_rgba(17,34,26,0.12)]">
                      <Image
                        src={space.image}
                        alt={space.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <p className="editorial-kicker text-brass">
                      0{idx + 1} · {space.setting} · {space.capacity}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-canopy">
                      {space.name}
                    </h3>
                    <p className="text-base leading-relaxed text-muted">
                      {space.description}
                    </p>
                    <p className="text-xs uppercase tracking-[0.14em] text-canopy/75 pt-1">
                      Ideal for: {space.idealFor.join(" · ")}
                    </p>
                    <div className="pt-2">
                      <Link
                        href={`/reservations?type=event&space=${encodeURIComponent(
                          space.name
                        )}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-canopy px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-moss"
                      >
                        <span>Enquire for {space.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-brass-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Facts (Citation-Ready GEO & Local Context) */}
      <section
        data-aeo-summary
        aria-labelledby="quick-facts-heading"
        className="bg-sand/45 py-16 sm:py-20 border-b border-canopy/10"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <Reveal className="space-y-3 mb-10">
            <p className="font-script text-3xl text-brass">at a glance</p>
            <h2
              id="quick-facts-heading"
              className="font-editorial text-3xl sm:text-5xl uppercase tracking-wide text-canopy"
            >
              The Garden Ikoyi — Key Facts
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted max-w-3xl">
              The Garden Ikoyi is an urban green space, restaurant, botanical
              cocktail bar, and 500-guest event venue at No. 8 Bayo Kuku Road,
              off Alfred Rewane Road, Ikoyi, Lagos — serving guests across
              Ikoyi, Victoria Island, Lagos Island, and Lekki.
            </p>
          </Reveal>

          <dl className="grid grid-cols-1 gap-x-10 gap-y-6 border-y border-canopy/12 py-8 sm:grid-cols-2 lg:grid-cols-3 text-sm">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                Location
              </dt>
              <dd className="mt-1.5 text-ink">
                No. 8 Bayo Kuku Road, Off Alfred Rewane Road, Ikoyi, Lagos
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                Operated By
              </dt>
              <dd className="mt-1.5 text-ink">RF Gardens (RGF)</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                Event Capacity
              </dt>
              <dd className="mt-1.5 text-ink">
                Up to 500 guests across 4 customizable spaces
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                Reservations & Events
              </dt>
              <dd className="mt-1.5 text-ink">+234 812 423 0942 (Phone & WhatsApp)</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                Food Orders
              </dt>
              <dd className="mt-1.5 text-ink">+234 816 215 9198</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                Operating Hours
              </dt>
              <dd className="mt-1.5 text-ink">
                Mon 9am–10pm · Tue 9am–12am · Wed–Sat 9am–1am · Sun 10am–12am
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <Reveal className="mb-10 space-y-3">
            <p className="editorial-kicker text-brass flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" />
              <span>Visitor Information</span>
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-ink">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal>
            <FaqAccordion />
          </Reveal>
        </div>
      </section>
    </>
  );
}
