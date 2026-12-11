"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen || !drawerRef.current || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
      );
      if (linksRef.current) {
        gsap.fromTo(
          linksRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.06,
            delay: 0.08,
            ease: "power3.out",
          }
        );
      }
    }, drawerRef);
    return () => ctx.revert();
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ease-out ${
          scrolled
            ? "bg-ivory/94 py-3 shadow-[0_10px_30px_rgba(22,58,36,0.07)] backdrop-blur-md border-b border-canopy/10"
            : "bg-ivory py-4 sm:py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Transparent Logo Only */}
          <Link
            href="/"
            aria-label="The Garden Ikoyi — Home"
            className="group relative flex items-center shrink-0 transition-transform duration-300 ease-out hover:scale-[1.04]"
          >
            <Image
              src="/images/logo.png"
              alt="The Garden Ikoyi"
              width={122}
              height={70}
              priority
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Centered Minimal Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-9 xl:gap-11"
          >
            {SITE_INFO.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                    active ? "text-canopy" : "text-ink/75 hover:text-canopy"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-brass transition-transform duration-300 ease-out origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Pill CTA — Green Primary + Orange Secondary Hover */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/reservations"
              className="group inline-flex items-center gap-3 rounded-full border border-canopy/20 bg-white/90 pl-5 pr-1.5 py-1.5 text-xs font-semibold tracking-wide text-canopy transition-all duration-300 ease-out hover:border-canopy hover:shadow-md"
            >
              <span>Reserve now</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-canopy text-white transition-all duration-300 ease-out group-hover:rotate-45 group-hover:bg-brass">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-canopy/20 bg-white text-canopy transition-colors duration-300 hover:border-brass hover:text-brass lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-ivory px-6 pb-10 pt-6 text-ink lg:hidden overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-canopy/12">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                <Image
                  src="/images/logo.png"
                  alt="The Garden Ikoyi"
                  width={110}
                  height={64}
                  className="h-11 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-canopy/20 text-canopy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div ref={linksRef} className="mt-6 flex flex-col">
              {SITE_INFO.navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between border-b border-canopy/10 py-4 font-editorial text-3xl uppercase tracking-wide transition-colors duration-300 ${
                      active ? "text-canopy" : "text-ink/85 hover:text-canopy"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-brass" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-10 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted">
              <div>
                <p className="uppercase tracking-[0.16em] text-brass font-semibold">
                  Reservations & Events
                </p>
                <a
                  href={`tel:${SITE_INFO.contact.eventsTel}`}
                  className="text-canopy mt-1 block font-semibold"
                >
                  {SITE_INFO.contact.eventsPhone}
                </a>
              </div>
              <div>
                <p className="uppercase tracking-[0.16em] text-brass font-semibold">
                  Food Orders
                </p>
                <a
                  href={`tel:${SITE_INFO.contact.foodOrderTel}`}
                  className="text-canopy mt-1 block font-semibold"
                >
                  {SITE_INFO.contact.foodOrderPhone}
                </a>
              </div>
            </div>
            <Link
              href="/reservations"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-between rounded-full border border-canopy/20 bg-white pl-6 pr-2 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-canopy"
            >
              <span>Make a Reservation</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-canopy text-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
