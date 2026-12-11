import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center bg-canopy px-6 pt-28 pb-20 text-ivory">
      <div className="mx-auto max-w-xl text-center space-y-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-brass/40 bg-moss/60 text-brass-light">
          <Compass className="h-6 w-6" />
        </div>
        <p className="editorial-kicker text-brass-light">404 · Page Not Found</p>
        <h1 className="font-display text-5xl sm:text-6xl font-light tracking-tight">
          Lost in the Garden
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-ivory/75">
          The page you are looking for may have moved or no longer exists. Let us
          guide you back to our spaces, menu, or reservation desk.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-canopy transition-colors hover:bg-ivory"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:border-brass-light hover:text-brass-light"
          >
            <span>Explore Menu</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
