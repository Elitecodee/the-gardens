"use client";

import Link from "next/link";
import Image from "next/image";
import { SITE_INFO } from "@/data/site";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    if (prefersReducedMotion()) {
      window.scrollTo({ top: 0 });
      return;
    }
    const { gsap } = getGsap();
    gsap.to(window, {
      scrollTo: { y: 0 },
      duration: 1.2,
      ease: "power3.inOut",
    });
  };

  return (
    <footer className="relative w-full bg-ivory pt-16">
      {/* Centered Circular BACK TO TOP Button — Forest Green Primary + Orange Secondary Hover */}
      <div className="relative w-full">
        <div className="absolute left-1/2 -top-11 z-20 -translate-x-1/2">
          <div className="rounded-full bg-ivory p-2.5">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full bg-canopy text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_rgba(22,58,36,0.34)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:bg-brass"
            >
              <span>Back to</span>
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Full-width Soft Cream Footer */}
        <div className="w-full bg-sand/90 border-t border-canopy/10 px-5 pb-10 pt-20 sm:px-8 lg:px-14">
          <div className="mx-auto max-w-[1440px]">
            {/* Top Info Row */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start">
              <div className="space-y-2 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-ink/80 leading-relaxed">
                <p className="font-semibold text-canopy">No. 8 Bayo Kuku Road</p>
                <p>Off Alfred Rewane Road, Ikoyi</p>
                <p>Lagos State, Nigeria</p>
                <p className="pt-2">
                  Events:{" "}
                  <a
                    href={`tel:${SITE_INFO.contact.eventsTel}`}
                    className="font-medium text-canopy hover:text-brass transition-colors"
                  >
                    {SITE_INFO.contact.eventsPhone}
                  </a>{" "}
                  · Food:{" "}
                  <a
                    href={`tel:${SITE_INFO.contact.foodOrderTel}`}
                    className="font-medium text-canopy hover:text-brass transition-colors"
                  >
                    {SITE_INFO.contact.foodOrderPhone}
                  </a>
                </p>
              </div>

              <div className="md:text-right space-y-2">
                <p className="ml-auto max-w-sm text-[11px] sm:text-xs uppercase tracking-[0.14em] text-ink/80 leading-relaxed">
                  An urban green space crafted by RF Gardens for unhurried
                  dining, open-flame grills, botanical cocktails, and timeless
                  Ikoyi gatherings.
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  Mon 9am–10pm · Tue 9am–12am · Wed–Sat 9am–1am · Sun 10am–12am
                </p>
              </div>
            </div>

            {/* Horizontal Social Bar */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-y border-canopy/12 py-5 sm:flex sm:items-center sm:justify-between">
              {SITE_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold uppercase tracking-[0.18em] text-canopy/85 transition-colors duration-300 hover:text-brass"
                >
                  {s.name}
                </a>
              ))}
              <a
                href={`https://wa.me/${SITE_INFO.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-canopy/85 transition-colors duration-300 hover:text-brass"
              >
                WhatsApp
              </a>
            </div>

            {/* Bottom Bar */}
            <div className="mt-7 flex flex-col items-center justify-between gap-6 sm:flex-row">
              <p className="text-[11px] text-muted order-2 sm:order-1">
                © {year} The Garden Ikoyi. All rights reserved.
              </p>

              <Link
                href="/"
                aria-label="The Garden Ikoyi"
                className="order-1 sm:order-2 transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src="/images/logo.png"
                  alt="The Garden Ikoyi"
                  width={108}
                  height={62}
                  className="h-11 w-auto object-contain"
                />
              </Link>

              <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.14em] text-muted order-3">
                <Link
                  href="/privacy-policy"
                  className="hover:text-canopy transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="hover:text-canopy transition-colors"
                >
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
