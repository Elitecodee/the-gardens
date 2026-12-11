"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { SITE_INFO, VENUE_SPACES } from "@/data/site";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import TornPaperEdge from "@/components/TornPaperEdge";
import PalmWatermark from "@/components/PalmWatermark";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";

const EXPERIENCE_ITEMS = [
  {
    title: "CURATED MENU & GRILLS",
    description:
      "From Nigerian breakfast classics and coastal pastas to open-flame platters and signature suya—crafted fresh every day.",
    image: "/images/dish-4.jpg",
  },
  {
    title: "FOUR VERSATILE SPACES",
    description:
      "Host up to 500 guests in The Glasshouse, gather on The Astro Turf, unwind on The Deck, or dine privately in The Cabana.",
    image: "/images/space-1.jpg",
  },
  {
    title: "BOTANICAL COCKTAIL BAR",
    description:
      "Signature spritzers, fresh garden infusions, zero-proof mocktails, fine champagnes, and curated single malts.",
    image: "/images/cocktail-1.jpg",
  },
  {
    title: "EFFORTLESS HOSPITALITY",
    description:
      "Created by RF Gardens at No. 8 Bayo Kuku Road—seamless service from table booking to bespoke private events.",
    image: "/images/space-7.jpg",
  },
];

const CAROUSEL_OFFERINGS = [
  {
    name: "Seafood Owanbe Sauce",
    price: "₦37,000",
    meta: "Main Course · Signature",
    location: "Kitchen · Ikoyi",
    image: "/images/dish-4.jpg",
  },
  {
    name: "Smoked Awo Pasta",
    price: "₦22,500",
    meta: "Pasta · Guinea Fowl",
    location: "Kitchen · Ikoyi",
    image: "/images/dish-6.jpg",
  },
  {
    name: "Garden Exotic Platter",
    price: "₦250,000",
    meta: "Cookout · Group Feast",
    location: "Open Grill · Ikoyi",
    image: "/images/dish-7.jpg",
  },
  {
    name: "The Garden Signature",
    price: "₦13,500",
    meta: "Botanical Cocktail",
    location: "Garden Bar · Ikoyi",
    image: "/images/cocktail-1.jpg",
  },
  {
    name: "The Garden Pizza",
    price: "₦20,000",
    meta: "Stone-Baked · Vegetarian",
    location: "Kitchen · Ikoyi",
    image: "/images/pizza.jpg",
  },
  {
    name: "The Garden Sunrise",
    price: "₦18,000",
    meta: "Breakfast Platter",
    location: "Morning Menu · Ikoyi",
    image: "/images/dish-8.jpg",
  },
];

const MOMENTS_SLIDES = [
  {
    src: "/images/space-2.jpg",
    alt: "Lush tropical palms at The Garden Ikoyi",
    quote:
      "Seven dishes. Six drinks. That’s what we started with. Our initial menu was lean but perfectly curated. Our offerings have grown a lot since then, but our commitment to perfection remains.",
    author: "THE GARDEN IKOYI · OUR STORY",
  },
  {
    src: "/images/space-5.jpg",
    alt: "Shaded outdoor terrace dining on The Deck",
    quote:
      "At RF Gardens, we believe in the power of bringing people together. Whether it’s a grand celebration, an intimate gathering, or a corporate event, our spaces adapt seamlessly to your vision.",
    author: "RF GARDENS · OUR VISION",
  },
  {
    src: "/images/cocktail-2.jpg",
    alt: "Signature botanical cocktails at dusk",
    quote:
      "Nestled at No. 8 Bayo Kuku Road in Ikoyi, The Garden offers a tranquil urban green escape for unhurried dining, open-flame grills, and twilight conversations beneath mature trees.",
    author: "NO. 8 BAYO KUKU ROAD · IKOYI",
  },
];

const POLAROID_LAYOUT = [
  { startX: 85, startRot: -18, endRot: -6.5, offsetY: 16 },
  { startX: 30, startRot: 12, endRot: -2.2, offsetY: 42 },
  { startX: -30, startRot: -14, endRot: 2.8, offsetY: 36 },
  { startX: -85, startRot: 16, endRot: 7, offsetY: 12 },
];

export default function HomeClient() {
  const [activeExp, setActiveExp] = useState(1);
  const [momentIdx, setMomentIdx] = useState(0);

  // Quick booking form state
  const [quickName, setQuickName] = useState("");
  const [quickPhone, setQuickPhone] = useState("");
  const [quickMessage, setQuickMessage] = useState("");
  const [quickAgreed, setQuickAgreed] = useState(true);
  const [quickSent, setQuickSent] = useState(false);

  // GSAP refs
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroScriptRef = useRef<HTMLParagraphElement>(null);
  const heroMetaLeftRef = useRef<HTMLParagraphElement>(null);
  const heroMetaRightRef = useRef<HTMLParagraphElement>(null);
  const heroPhotoRef = useRef<HTMLDivElement>(null);

  const clotheslineSectionRef = useRef<HTMLElement>(null);
  const polaroidRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const expImageRef = useRef<HTMLDivElement>(null);
  const momentMainRef = useRef<HTMLDivElement>(null);
  const momentQuoteRef = useRef<HTMLDivElement>(null);

  // Draggable carousel + floating DRAG cursor refs
  const carouselWrapRef = useRef<HTMLDivElement>(null);
  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const dragCursorRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);
  const quickXRef = useRef<((v: number) => void) | null>(null);
  const quickYRef = useRef<((v: number) => void) | null>(null);

  // 1. Hero Entrance + Torn-Paper Parallax + Polaroid Clothesline Swing
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (heroTitleRef.current) {
        const words = heroTitleRef.current.querySelectorAll(".hero-word");
        heroTl.from(words, {
          yPercent: 112,
          opacity: 0,
          duration: 1.0,
          stagger: 0.1,
          clearProps: "transform,opacity",
        });
      }

      if (heroScriptRef.current) {
        heroTl.fromTo(
          heroScriptRef.current,
          { clipPath: "inset(0 100% 0 0)", opacity: 0.2 },
          {
            clipPath: "inset(0 0% 0 0)",
            opacity: 1,
            duration: 1.2,
            ease: "power2.inOut",
          },
          0.32
        );
      }

      heroTl.from(
        [heroMetaLeftRef.current, heroMetaRightRef.current],
        {
          y: 18,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          clearProps: "transform,opacity",
        },
        0.4
      );

      if (heroPhotoRef.current && heroSectionRef.current) {
        gsap.to(heroPhotoRef.current, {
          yPercent: 12,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (clotheslineSectionRef.current) {
        polaroidRefs.current.forEach((card, i) => {
          if (!card) return;
          const cfg = POLAROID_LAYOUT[i];
          gsap.fromTo(
            card,
            {
              x: cfg.startX,
              y: cfg.offsetY + 26,
              rotation: cfg.startRot,
              opacity: 0.4,
              scale: 0.93,
            },
            {
              x: 0,
              y: cfg.offsetY,
              rotation: cfg.endRot,
              opacity: 1,
              scale: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: clotheslineSectionRef.current,
                start: "top 84%",
                end: "center 52%",
                scrub: 1.15,
              },
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  // 2. Smooth crossfade for Experience photo
  useEffect(() => {
    if (!expImageRef.current || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        expImageRef.current,
        { opacity: 0.25, scale: 1.045 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
      );
    }, expImageRef);
    return () => ctx.revert();
  }, [activeExp]);

  // 3. Smooth crossfade for Moments 3-up slider & editorial quote
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (momentMainRef.current) {
        gsap.fromTo(
          momentMainRef.current,
          { opacity: 0.35, scale: 1.03 },
          { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }
        );
      }
      if (momentQuoteRef.current) {
        gsap.fromTo(
          momentQuoteRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
        );
      }
    });
    return () => ctx.revert();
  }, [momentIdx]);

  // 4. 60fps GSAP quickTo for floating DRAG cursor
  useEffect(() => {
    if (!dragCursorRef.current || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    quickXRef.current = gsap.quickTo(dragCursorRef.current, "x", {
      duration: 0.26,
      ease: "power3.out",
    });
    quickYRef.current = gsap.quickTo(dragCursorRef.current, "y", {
      duration: 0.26,
      ease: "power3.out",
    });
  }, []);

  const handleCarouselMove = (e: MouseEvent<HTMLDivElement>) => {
    if (carouselWrapRef.current && quickXRef.current && quickYRef.current) {
      const rect = carouselWrapRef.current.getBoundingClientRect();
      quickXRef.current(e.clientX - rect.left - 44);
      quickYRef.current(e.clientY - rect.top - 44);
    }

    if (!isDraggingRef.current || !carouselTrackRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselTrackRef.current.offsetLeft;
    const walk = (x - dragStartXRef.current) * 1.45;
    carouselTrackRef.current.scrollLeft = dragScrollLeftRef.current - walk;
  };

  const handleCarouselEnter = () => {
    if (!dragCursorRef.current || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    gsap.to(dragCursorRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.3,
      ease: "back.out(1.7)",
    });
  };

  const handleCarouselLeave = () => {
    isDraggingRef.current = false;
    if (!dragCursorRef.current || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    gsap.to(dragCursorRef.current, {
      scale: 0.4,
      opacity: 0,
      duration: 0.22,
      ease: "power2.in",
    });
  };

  const handleCarouselDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!carouselTrackRef.current) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.pageX - carouselTrackRef.current.offsetLeft;
    dragScrollLeftRef.current = carouselTrackRef.current.scrollLeft;
    if (dragCursorRef.current && !prefersReducedMotion()) {
      const { gsap } = getGsap();
      gsap.to(dragCursorRef.current, { scale: 0.86, duration: 0.16 });
    }
  };

  const handleCarouselUp = () => {
    isDraggingRef.current = false;
    if (dragCursorRef.current && !prefersReducedMotion()) {
      const { gsap } = getGsap();
      gsap.to(dragCursorRef.current, { scale: 1, duration: 0.22 });
    }
  };

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || !quickPhone.trim() || !quickAgreed) return;
    setQuickSent(true);
    const text = [
      "Hello The Garden Ikoyi!",
      `Name: ${quickName.trim()}`,
      `Phone: ${quickPhone.trim()}`,
      quickMessage.trim() ? `Enquiry: ${quickMessage.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${SITE_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
        text
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const activeMoment = MOMENTS_SLIDES[momentIdx];

  return (
    <>
      {/* 1. HERO SECTION — Full 100% Width, Forest Green Primary + Amber-Orange Secondary */}
      <section ref={heroSectionRef} className="relative w-full bg-ivory">
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pt-4 pb-8 sm:px-8 sm:pt-6 lg:px-14 lg:pb-10">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-9 overflow-hidden">
              <h1
                ref={heroTitleRef}
                className="font-editorial text-[3.1rem] sm:text-[4.8rem] md:text-[5.9rem] lg:text-[7.1rem] uppercase leading-[0.94] tracking-[-0.01em] text-canopy"
              >
                <span className="inline-block overflow-hidden align-bottom mr-3 sm:mr-5">
                  <span className="hero-word inline-block">THE</span>
                </span>
                <span className="inline-block overflow-hidden align-bottom mr-3 sm:mr-5">
                  <span className="hero-word inline-block">GARDEN</span>
                </span>
                <span className="inline-block overflow-hidden align-bottom">
                  <span className="hero-word inline-block">IKOYI</span>
                </span>
              </h1>
            </div>

            <p
              ref={heroMetaRightRef}
              className="lg:col-span-3 text-xs sm:text-[13px] leading-relaxed text-muted max-w-xs"
            >
              An urban green space at No. 8 Bayo Kuku Road — crafted for
              unhurried dining, botanical cocktails, and timeless Ikoyi
              gatherings.
            </p>
          </div>

          <div className="mt-4 sm:mt-5 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <p
              ref={heroMetaLeftRef}
              className="md:col-span-4 text-xs sm:text-[13px] leading-relaxed text-muted max-w-xs"
            >
              Seven dishes. Six drinks. That’s what we started with — now a
              beloved sanctuary beneath mature trees in Lagos.
            </p>
            <div className="md:col-span-8 md:text-right">
              <p
                ref={heroScriptRef}
                className="font-script text-4xl sm:text-5xl md:text-6xl lg:text-[4.4rem] leading-none text-brass pr-2"
              >
                your urban sanctuary
              </p>
            </div>
          </div>
        </div>

        {/* Full-bleed 100% Width Hero Venue Photo framed by Torn Paper Edges */}
        <div className="relative h-[56vh] sm:h-[68vh] lg:h-[78vh] w-full overflow-hidden">
          <TornPaperEdge position="top" />

          <div ref={heroPhotoRef} className="absolute -inset-y-12 inset-x-0">
            <Image
              src="/images/space-1.jpg"
              alt="The Garden Ikoyi lush outdoor pavilion and greenery in Lagos"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canopy/45 via-transparent to-canopy/10" />
          </div>

          {/* Subtle translucent editorial inner frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 sm:inset-x-10 lg:inset-x-14 top-12 bottom-12 z-10 rounded-2xl border border-white/45"
          />

          {/* Floating quick-action links inside hero frame */}
          <div className="absolute bottom-14 sm:bottom-16 left-8 right-8 sm:left-14 sm:right-14 lg:left-20 lg:right-20 z-10 flex flex-wrap items-end justify-end gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-ivory/95 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-canopy backdrop-blur-sm transition-all duration-300 hover:bg-brass hover:text-white"
              >
                <span>Explore Menu</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/reservations"
                className="inline-flex items-center gap-2 rounded-full bg-canopy px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-lg transition-all duration-300 hover:bg-brass"
              >
                <span>Reserve Table</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <TornPaperEdge position="bottom" />
        </div>
      </section>

      {/* 2. ABOUT US — "THE PEACE OF NATURE" + HANGING POLAROID CLOTHESLINE */}
      <section
        ref={clotheslineSectionRef}
        className="relative w-full overflow-hidden bg-ivory pt-16 pb-20 sm:pt-24 sm:pb-28"
      >
        <PalmWatermark className="absolute -left-16 bottom-6 w-64 sm:w-80 text-canopy/[0.06]" />

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 text-center">
          <p className="font-script text-3xl sm:text-4xl text-brass">about us</p>
          <h2 className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] uppercase tracking-wide text-canopy mt-1">
            THE PEACE OF NATURE
          </h2>
        </div>

        {/* Clothesline String + 4 Hanging Polaroids */}
        <div className="relative mx-auto mt-6 sm:mt-10 max-w-6xl px-4 sm:px-8">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 110"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none hidden md:block w-full h-24 -mb-14"
          >
            <path
              d="M0 10 Q 600 105 1200 10"
              stroke="#163A24"
              strokeWidth="1.6"
              strokeOpacity="0.45"
            />
          </svg>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 items-start pt-4 pb-10">
            {VENUE_SPACES.map((space, idx) => (
              <Link
                key={space.id}
                href="/about#spaces"
                ref={(el) => {
                  polaroidRefs.current[idx] = el;
                }}
                style={{ transformOrigin: "top center" }}
                className="polaroid-card group relative mx-auto block w-full max-w-[270px] rounded-[4px] p-3 pb-7"
              >
                {/* Wooden Clothespin */}
                <span
                  aria-hidden="true"
                  className="absolute -top-6 left-1/2 z-20 h-11 w-3 -translate-x-1/2 rounded-[2px] bg-gradient-to-b from-[#d8bc93] via-[#c7a576] to-[#a88455] shadow-md border border-[#8e6d43]/40"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[2px] bg-[#6d5130]/50" />
                </span>

                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-sand">
                  <Image
                    src={space.image}
                    alt={space.name}
                    fill
                    sizes="(max-width: 640px) 80vw, 270px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-editorial text-lg sm:text-xl uppercase tracking-wider text-canopy group-hover:text-brass transition-colors duration-300">
                    {space.name}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-muted">
                    {space.capacity}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 3. EDITORIAL MANIFESTO + 3x2 CHECKERBOARD STORY GRID */}
        <div className="relative mx-auto mt-12 sm:mt-16 max-w-6xl px-5 sm:px-8 lg:px-10">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h3 className="font-editorial text-2xl sm:text-3xl lg:text-[2.2rem] uppercase leading-snug tracking-wide text-canopy">
              WE CREATE MOMENTS IN IKOYI THAT BALANCE NATURE, FLAVOR, AND
              UNHURRIED HOSPITALITY.
            </h3>
          </Reveal>

          <Reveal
            staggerChildren
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <div className="flex flex-col items-center justify-center rounded-2xl bg-sand/60 p-7 text-center border border-canopy/8 transition-colors duration-300 hover:border-brass/40">
              <p className="font-editorial text-3xl sm:text-4xl text-canopy">
                7 DISHES
              </p>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted max-w-[235px]">
                Our beginning — seven dishes and six drinks, lean and perfectly
                curated with lasting commitment to craft.
              </p>
            </div>

            <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-[215px] overflow-hidden rounded-2xl border border-canopy/10">
              <Image
                src="/images/space-3.jpg"
                alt="The Astro Turf courtyard at The Garden Ikoyi"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl bg-sand/60 p-7 text-center border border-canopy/8 transition-colors duration-300 hover:border-brass/40">
              <p className="font-editorial text-3xl sm:text-4xl text-canopy">
                4 SPACES
              </p>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted max-w-[235px]">
                The Glasshouse, The Astro Turf, The Deck, and The Cabana —
                adaptable for intimate dinners or 500-guest galas.
              </p>
            </div>

            <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-[215px] overflow-hidden rounded-2xl border border-canopy/10">
              <Image
                src="/images/dish-1.jpg"
                alt="Freshly plated culinary offering at The Garden Ikoyi"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl bg-sand/60 p-7 text-center border border-canopy/8 transition-colors duration-300 hover:border-brass/40">
              <p className="font-editorial text-3xl sm:text-4xl text-canopy">
                BAYO KUKU
              </p>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted max-w-[235px]">
                Created by RF Gardens at No. 8 Bayo Kuku Road — a tranquil green
                sanctuary in the heart of Ikoyi, Lagos.
              </p>
            </div>

            <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-[215px] overflow-hidden rounded-2xl border border-canopy/10">
              <Image
                src="/images/space-8.jpg"
                alt="Evening lighting and ambience at The Garden Ikoyi"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          </Reveal>

          <div className="mt-10 flex justify-center">
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 rounded-full border border-canopy/20 bg-white pl-5 pr-1.5 py-1.5 text-xs font-semibold text-canopy transition-all duration-300 hover:border-canopy hover:shadow-md"
            >
              <span>Learn more</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-canopy text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-brass">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY US? — INTERACTIVE GREEN HIGHLIGHT LIST */}
      <section className="relative w-full bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal className="text-center mb-12 sm:mb-14">
            <p className="font-script text-3xl sm:text-4xl text-brass">
              why us?
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] uppercase tracking-wide text-canopy mt-1">
              OUR EXPERIENCE
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Interactive Rows — Forest Green Active Bar + Amber-Orange Accent */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-2.5">
              {EXPERIENCE_ITEMS.map((item, idx) => {
                const isActive = idx === activeExp;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onMouseEnter={() => setActiveExp(idx)}
                    onClick={() => setActiveExp(idx)}
                    className={`group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl px-5 sm:px-7 py-5 sm:py-6 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "bg-canopy text-white shadow-[0_16px_36px_rgba(22,58,36,0.28)] translate-x-1"
                        : "bg-sand/65 text-ink hover:bg-sand"
                    }`}
                  >
                    <p
                      className={`max-w-sm text-xs sm:text-[13px] leading-relaxed transition-colors duration-300 ${
                        isActive ? "text-ivory/90" : "text-muted"
                      }`}
                    >
                      {item.description}
                    </p>
                    <span
                      className={`shrink-0 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] sm:text-right max-w-[195px] transition-colors duration-300 ${
                        isActive ? "text-brass-light" : "text-canopy"
                      }`}
                    >
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Tall Feature Photo */}
            <div className="lg:col-span-5">
              <div
                ref={expImageRef}
                className="relative aspect-[4/4.6] lg:aspect-auto lg:h-full min-h-[340px] w-full overflow-hidden rounded-2xl border border-canopy/10 shadow-[0_20px_45px_rgba(22,58,36,0.14)]"
              >
                <Image
                  src={EXPERIENCE_ITEMS[activeExp].image}
                  alt={EXPERIENCE_ITEMS[activeExp].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DRAGGABLE CAROUSEL WITH FLOATING GREEN/AMBER "DRAG" CURSOR */}
      <section className="relative w-full overflow-hidden bg-ivory py-16 sm:py-24">
        <PalmWatermark flip className="absolute -right-12 top-0 w-64 sm:w-80 text-canopy/[0.06]" />

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 text-center">
          <p className="font-script text-3xl sm:text-4xl text-brass">
            on the menu
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] uppercase tracking-wide text-canopy mt-1">
            SIGNATURE OFFERINGS
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs sm:text-sm leading-relaxed text-muted">
            Find your balance of comforting Nigerian classics, open-flame
            platters, artisanal pastas, and botanical cocktails. Drag to
            explore.
          </p>
        </div>

        {/* Full-Width Interactive Drag Zone */}
        <div
          ref={carouselWrapRef}
          onMouseMove={handleCarouselMove}
          onMouseEnter={handleCarouselEnter}
          onMouseLeave={handleCarouselLeave}
          onMouseDown={handleCarouselDown}
          onMouseUp={handleCarouselUp}
          className="relative mt-10 sm:mt-12 w-full cursor-grab active:cursor-grabbing select-none"
        >
          {/* Floating Circular DRAG Cursor — Deep Forest Green + Orange Rim */}
          <div
            ref={dragCursorRef}
            aria-hidden="true"
            className="pointer-events-none hidden lg:flex absolute top-0 left-0 z-30 h-[88px] w-[88px] items-center justify-center rounded-full bg-canopy/92 border border-brass-light/60 text-xs font-semibold uppercase tracking-[0.2em] text-ivory shadow-[0_14px_30px_rgba(22,58,36,0.38)] backdrop-blur-sm opacity-0 scale-50"
          >
            DRAG
          </div>

          <div
            ref={carouselTrackRef}
            className="no-scrollbar flex gap-5 sm:gap-6 overflow-x-auto px-5 sm:px-8 lg:px-14 pb-4"
          >
            {CAROUSEL_OFFERINGS.map((item) => (
              <article
                key={item.name}
                className="group relative h-[380px] sm:h-[430px] w-[78vw] sm:w-[350px] lg:w-[390px] shrink-0 overflow-hidden rounded-2xl border border-canopy/10 bg-sand"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 80vw, 400px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canopy/90 via-canopy/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl sm:text-[1.65rem] font-medium leading-tight">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-base sm:text-lg font-semibold text-brass-light tabular-nums">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-ivory/80">{item.meta}</p>
                  <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-ivory/75">
                    <MapPin className="h-3 w-3 text-brass-light" />
                    <span>{item.location}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/menu"
            className="group inline-flex items-center gap-3 rounded-full border border-canopy/20 bg-white pl-5 pr-1.5 py-1.5 text-xs font-semibold text-canopy transition-all duration-300 hover:border-canopy hover:shadow-md"
          >
            <span>Discover full menu</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-canopy text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-brass">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* 6. VISUAL MOMENTS 3-UP SLIDER + EDITORIAL QUOTE */}
      <section className="relative w-full overflow-hidden bg-ivory py-14 sm:py-20">
        <PalmWatermark className="absolute -left-12 bottom-0 w-56 sm:w-72 text-canopy/[0.06]" />

        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-12 items-center">
            <div className="hidden sm:block sm:col-span-3 relative aspect-[4/3] overflow-hidden rounded-2xl opacity-75 transition-opacity duration-500">
              <Image
                src={
                  MOMENTS_SLIDES[
                    (momentIdx - 1 + MOMENTS_SLIDES.length) %
                      MOMENTS_SLIDES.length
                  ].src
                }
                alt="The Garden Ikoyi ambience"
                fill
                sizes="25vw"
                className="object-cover"
              />
            </div>

            <div className="sm:col-span-6 relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_20px_45px_rgba(22,58,36,0.16)]">
              <div ref={momentMainRef} className="relative h-full w-full">
                <Image
                  src={activeMoment.src}
                  alt={activeMoment.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  setMomentIdx(
                    (momentIdx - 1 + MOMENTS_SLIDES.length) %
                      MOMENTS_SLIDES.length
                  )
                }
                aria-label="Previous slide"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/95 text-canopy shadow-md transition-all duration-300 hover:bg-canopy hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setMomentIdx((momentIdx + 1) % MOMENTS_SLIDES.length)
                }
                aria-label="Next slide"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/95 text-canopy shadow-md transition-all duration-300 hover:bg-canopy hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="hidden sm:block sm:col-span-3 relative aspect-[4/3] overflow-hidden rounded-2xl opacity-75 transition-opacity duration-500">
              <Image
                src={MOMENTS_SLIDES[(momentIdx + 1) % MOMENTS_SLIDES.length].src}
                alt="The Garden Ikoyi hospitality"
                fill
                sizes="25vw"
                className="object-cover"
              />
            </div>
          </div>

          <div
            ref={momentQuoteRef}
            className="mx-auto mt-8 max-w-2xl text-center space-y-4"
          >
            <p className="font-display text-5xl leading-none text-brass">”</p>
            <p className="text-sm sm:text-base leading-relaxed text-ink/85">
              {activeMoment.quote}
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy pt-1">
              {activeMoment.author}
            </p>
          </div>
        </div>
      </section>

      {/* 7. FAQ — SPLIT ACCORDION + FEATURE PHOTO */}
      <section className="relative w-full overflow-hidden bg-ivory py-16 sm:py-24">
        <PalmWatermark className="absolute -left-16 top-4 w-64 sm:w-80 text-canopy/[0.06]" />

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Reveal className="text-center mb-12 sm:mb-14">
            <p className="font-script text-3xl sm:text-4xl text-brass">faq</p>
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] uppercase tracking-wide text-canopy mt-1 leading-[1.02]">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <FaqAccordion />
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl border border-canopy/10 shadow-[0_18px_40px_rgba(22,58,36,0.12)]">
                <Image
                  src="/images/space-6.jpg"
                  alt="The Garden Ikoyi architecture and greenery"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. MINIMALIST QUICK RESERVATION / ENQUIRY SECTION */}
      <section className="relative w-full bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center rounded-3xl bg-sand/65 p-7 sm:p-12 lg:p-16 border border-canopy/10">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal uppercase leading-[1.15] text-canopy">
                Reserve Your Table, Host Your Event, and Experience Ikoyi’s
                Green Oasis
              </h2>
              <p className="font-script text-3xl sm:text-4xl text-brass">
                real flavor, real serenity.
              </p>
              <p className="text-xs sm:text-sm text-muted max-w-md pt-2">
                Send a quick note below to connect directly with our
                reservations desk on WhatsApp, or use our full{" "}
                <Link
                  href="/reservations"
                  className="font-medium text-canopy underline underline-offset-4 hover:text-brass transition-colors"
                >
                  Reservations & Events form
                </Link>
                .
              </p>
            </div>

            <div className="lg:col-span-6">
              {quickSent ? (
                <div className="rounded-2xl bg-ivory p-7 text-center space-y-3 border border-canopy/20">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-canopy" />
                  <p className="font-editorial text-2xl uppercase text-canopy">
                    WhatsApp Concierge Opened
                  </p>
                  <p className="text-sm text-muted">
                    Your enquiry has been prepared for our Ikoyi reservations
                    desk ({SITE_INFO.contact.eventsPhone}).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickSent(false);
                      setQuickName("");
                      setQuickPhone("");
                      setQuickMessage("");
                    }}
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-brass underline"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="quick-name" className="sr-only">
                      Your Name
                    </label>
                    <input
                      id="quick-name"
                      type="text"
                      required
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full border-b border-canopy/25 bg-transparent py-3 text-sm text-ink placeholder:text-muted/80 transition-colors focus:border-canopy focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="quick-phone" className="sr-only">
                      Phone Number
                    </label>
                    <input
                      id="quick-phone"
                      type="tel"
                      required
                      value={quickPhone}
                      onChange={(e) => setQuickPhone(e.target.value)}
                      placeholder="Phone"
                      className="w-full border-b border-canopy/25 bg-transparent py-3 text-sm text-ink placeholder:text-muted/80 transition-colors focus:border-canopy focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="quick-msg" className="sr-only">
                      Message
                    </label>
                    <input
                      id="quick-msg"
                      type="text"
                      value={quickMessage}
                      onChange={(e) => setQuickMessage(e.target.value)}
                      placeholder="Message (date, guests, or preferred space)"
                      className="w-full border-b border-canopy/25 bg-transparent py-3 text-sm text-ink placeholder:text-muted/80 transition-colors focus:border-canopy focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
                    <label className="inline-flex items-center gap-2.5 text-xs text-muted cursor-pointer">
                      <input
                        type="checkbox"
                        checked={quickAgreed}
                        onChange={(e) => setQuickAgreed(e.target.checked)}
                        required
                        className="h-4 w-4 rounded border-canopy/30 accent-canopy"
                      />
                      <span>
                        I agree with the{" "}
                        <Link
                          href="/privacy-policy"
                          className="underline hover:text-canopy"
                        >
                          privacy policy
                        </Link>
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-3 rounded-full border border-canopy/20 bg-white pl-5 pr-1.5 py-1.5 text-xs font-semibold text-canopy transition-all duration-300 hover:border-canopy hover:shadow-md"
                    >
                      <span>Book a Table</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-canopy text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-brass">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
