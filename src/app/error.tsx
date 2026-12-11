"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <section className="flex min-h-[75vh] w-full items-center justify-center bg-ivory px-6 py-24 text-center">
      <div className="mx-auto max-w-lg space-y-5">
        <p className="font-script text-3xl text-brass">something paused</p>
        <h1 className="font-editorial text-4xl sm:text-5xl uppercase tracking-wide text-canopy">
          We Hit a Brief Hiccup
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-muted">
          An unexpected error occurred while loading this page. Please try again
          or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-canopy px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-brass"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-canopy/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-canopy transition-colors hover:border-canopy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
