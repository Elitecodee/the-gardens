"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import TornPaperEdge from "@/components/TornPaperEdge";
import PalmWatermark from "@/components/PalmWatermark";

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export default function PageBanner({
  kicker,
  title,
  subtitle,
  image,
  imageAlt,
}: PageBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.from(contentRef.current.children, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-ivory">
      <div className="relative overflow-hidden px-5 pt-10 pb-10 sm:px-8 lg:px-14 text-center">
        <PalmWatermark className="absolute -left-10 -top-8 w-52 sm:w-72 text-canopy/[0.06]" />
        <PalmWatermark flip className="absolute -right-10 -top-8 w-52 sm:w-72 text-canopy/[0.06]" />

        <div ref={contentRef} className="relative z-10 mx-auto max-w-4xl space-y-3">
          <p className="font-script text-3xl sm:text-4xl text-brass">{kicker}</p>
          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl uppercase tracking-wide text-canopy leading-[1.04]">
            {title}
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-muted pt-1">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Full 100% Width Torn-Paper Photo Strip */}
      <div className="relative h-[32vh] sm:h-[40vh] lg:h-[46vh] w-full overflow-hidden">
        <TornPaperEdge position="top" />
        <div ref={bgRef} className="absolute -inset-y-10 inset-x-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-canopy/15" />
        </div>
        <TornPaperEdge position="bottom" />
      </div>
    </section>
  );
}
