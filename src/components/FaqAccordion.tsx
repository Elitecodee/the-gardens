"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/site";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-canopy/12 border-y border-canopy/12">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="py-5 sm:py-6">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-4 text-left"
            >
              <span
                className={`text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
                  isOpen ? "text-canopy" : "text-ink/85 group-hover:text-canopy"
                }`}
              >
                {faq.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-all duration-300 ease-out ${
                  isOpen
                    ? "rotate-180 text-brass"
                    : "text-canopy/60 group-hover:text-brass"
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 pt-3.5"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-xs sm:text-sm leading-relaxed text-muted max-w-2xl">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
