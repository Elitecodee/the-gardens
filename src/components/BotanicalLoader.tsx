"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

interface FlowerParticle {
  id: number;
  angle: number;
  bloomRadius: number;
  disperseRadius: number;
  size: number;
  color: string;
  accent: string;
  kind: "blossom" | "petal" | "leaf";
  inner: boolean;
}

const FLOWERS: FlowerParticle[] = [
  // Inner ring — blooms then converges/disperses into the logo rosette
  { id: 1, angle: 0, bloomRadius: 56, disperseRadius: 14, size: 34, color: "#163A24", accent: "#E69419", kind: "blossom", inner: true },
  { id: 2, angle: 45, bloomRadius: 60, disperseRadius: 12, size: 30, color: "#E69419", accent: "#FFFBF5", kind: "blossom", inner: true },
  { id: 3, angle: 90, bloomRadius: 56, disperseRadius: 14, size: 34, color: "#1F5032", accent: "#F3B141", kind: "blossom", inner: true },
  { id: 4, angle: 135, bloomRadius: 60, disperseRadius: 12, size: 30, color: "#F3B141", accent: "#163A24", kind: "petal", inner: true },
  { id: 5, angle: 180, bloomRadius: 56, disperseRadius: 14, size: 34, color: "#163A24", accent: "#E69419", kind: "blossom", inner: true },
  { id: 6, angle: 225, bloomRadius: 60, disperseRadius: 12, size: 30, color: "#E69419", accent: "#FFFBF5", kind: "blossom", inner: true },
  { id: 7, angle: 270, bloomRadius: 56, disperseRadius: 14, size: 34, color: "#1F5032", accent: "#F3B141", kind: "blossom", inner: true },
  { id: 8, angle: 315, bloomRadius: 60, disperseRadius: 12, size: 30, color: "#F3B141", accent: "#163A24", kind: "petal", inner: true },

  // Outer ring — blooms wide then disperses gracefully outward into air
  { id: 9, angle: 22, bloomRadius: 108, disperseRadius: 270, size: 38, color: "#1F5032", accent: "#E69419", kind: "leaf", inner: false },
  { id: 10, angle: 67, bloomRadius: 118, disperseRadius: 295, size: 34, color: "#E69419", accent: "#FFFBF5", kind: "blossom", inner: false },
  { id: 11, angle: 112, bloomRadius: 108, disperseRadius: 270, size: 38, color: "#163A24", accent: "#F3B141", kind: "leaf", inner: false },
  { id: 12, angle: 157, bloomRadius: 118, disperseRadius: 295, size: 32, color: "#F3B141", accent: "#163A24", kind: "petal", inner: false },
  { id: 13, angle: 202, bloomRadius: 108, disperseRadius: 270, size: 38, color: "#1F5032", accent: "#E69419", kind: "leaf", inner: false },
  { id: 14, angle: 247, bloomRadius: 118, disperseRadius: 295, size: 34, color: "#E69419", accent: "#FFFBF5", kind: "blossom", inner: false },
  { id: 15, angle: 292, bloomRadius: 108, disperseRadius: 270, size: 38, color: "#163A24", accent: "#F3B141", kind: "leaf", inner: false },
  { id: 16, angle: 337, bloomRadius: 118, disperseRadius: 295, size: 32, color: "#F3B141", accent: "#163A24", kind: "petal", inner: false },
];

function BotanicalGlyph({
  kind,
  color,
  accent,
  size,
}: {
  kind: FlowerParticle["kind"];
  color: string;
  accent: string;
  size: number;
}) {
  if (kind === "leaf") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M20 4C29 9 33 18 29 29C25 34 15 34 11 29C7 18 11 9 20 4Z"
          fill={color}
          fillOpacity="0.88"
        />
        <path
          d="M20 7V31"
          stroke={accent}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
      </svg>
    );
  }

  if (kind === "petal") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M20 5C26 12 27 24 20 35C13 24 14 12 20 5Z"
          fill={color}
          fillOpacity="0.92"
        />
        <circle cx="20" cy="20" r="2.6" fill={accent} fillOpacity="0.85" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <g fill={color} fillOpacity="0.92">
        <ellipse cx="22" cy="11" rx="5.5" ry="9" />
        <ellipse cx="22" cy="33" rx="5.5" ry="9" />
        <ellipse cx="11" cy="22" rx="9" ry="5.5" />
        <ellipse cx="33" cy="22" rx="9" ry="5.5" />
      </g>
      <circle cx="22" cy="22" r="4" fill={accent} />
    </svg>
  );
}

export default function BotanicalLoader() {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const flowerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    document.body.style.overflow = "hidden";

    if (prefersReducedMotion()) {
      const timer = window.setTimeout(() => {
        document.body.style.overflow = "";
        setDone(true);
      }, 420);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = "";
      };
    }

    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setDone(true);
        },
      });

      // Phase 1: Flowers bloom outward from a tight center bud
      FLOWERS.forEach((f, idx) => {
        const el = flowerRefs.current[idx];
        if (!el) return;
        const rad = (f.angle * Math.PI) / 180;
        const bx = Math.cos(rad) * f.bloomRadius;
        const by = Math.sin(rad) * f.bloomRadius;

        tl.fromTo(
          el,
          {
            x: 0,
            y: 0,
            scale: 0,
            rotation: f.angle - 55,
            opacity: 0,
          },
          {
            x: bx,
            y: by,
            scale: 1,
            rotation: f.angle,
            opacity: 1,
            duration: 0.72,
            ease: "back.out(1.45)",
          },
          idx * 0.022
        );
      });

      // Subtle botanical halo pulse
      if (ringRef.current) {
        tl.fromTo(
          ringRef.current,
          { scale: 0.5, opacity: 0 },
          { scale: 1.15, opacity: 0.6, duration: 0.75, ease: "power2.out" },
          0.2
        );
      }

      // Phase 2: Flowers disperse — outer blossoms swirl & float outward while inner blossoms converge into the logo
      FLOWERS.forEach((f, idx) => {
        const el = flowerRefs.current[idx];
        if (!el) return;
        const rad = ((f.angle + (f.inner ? 35 : 28)) * Math.PI) / 180;
        const dx = Math.cos(rad) * f.disperseRadius;
        const dy = Math.sin(rad) * f.disperseRadius;

        tl.to(
          el,
          {
            x: dx,
            y: dy,
            scale: f.inner ? 0.18 : 1.35,
            rotation: f.angle + (f.inner ? 130 : 95),
            opacity: 0,
            duration: 0.85,
            ease: f.inner ? "power3.inOut" : "power2.out",
          },
          0.95 + (idx % 4) * 0.03
        );
      });

      // Logo emerges seamlessly from the dispersing flowers
      if (logoWrapRef.current) {
        tl.fromTo(
          logoWrapRef.current,
          { scale: 0.74, opacity: 0, y: 8 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          1.12
        );
      }

      if (taglineRef.current) {
        tl.fromTo(
          taglineRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
          1.45
        );
      }

      if (ringRef.current) {
        tl.to(
          ringRef.current,
          { scale: 1.5, opacity: 0, duration: 0.65, ease: "power2.out" },
          1.35
        );
      }

      // Phase 3: Smooth curtain lift revealing the website
      tl.to(
        [logoWrapRef.current, taglineRef.current],
        {
          y: -18,
          opacity: 0,
          duration: 0.45,
          ease: "power2.in",
        },
        2.15
      );

      tl.to(
        overlay,
        {
          yPercent: -100,
          duration: 0.75,
          ease: "power4.inOut",
        },
        2.32
      );
    }, overlay);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading The Garden Ikoyi"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ivory"
    >
      <div className="relative flex h-72 w-72 sm:h-80 sm:w-80 items-center justify-center">
        {/* Soft botanical halo ring */}
        <div
          ref={ringRef}
          aria-hidden="true"
          className="absolute h-44 w-44 rounded-full border border-canopy/15 bg-gradient-to-br from-canopy/[0.04] via-transparent to-brass/[0.08] opacity-0"
        />

        {/* Dispersing botanical flowers & petals */}
        {FLOWERS.map((flower, idx) => (
          <div
            key={flower.id}
            ref={(el) => {
              flowerRefs.current[idx] = el;
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform opacity-0"
          >
            <BotanicalGlyph
              kind={flower.kind}
              color={flower.color}
              accent={flower.accent}
              size={flower.size}
            />
          </div>
        ))}

        {/* Transparent Garden Ikoyi Logo */}
        <div
          ref={logoWrapRef}
          className="relative z-10 flex flex-col items-center opacity-0 will-change-transform"
        >
          <Image
            src="/images/logo.png"
            alt="The Garden Ikoyi"
            width={220}
            height={128}
            priority
            className="h-24 sm:h-28 w-auto object-contain"
          />
        </div>
      </div>

      <p
        ref={taglineRef}
        className="font-script text-3xl sm:text-4xl text-brass -mt-4 opacity-0"
      >
        your urban sanctuary
      </p>
    </div>
  );
}
