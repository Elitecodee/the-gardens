"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, Phone, ArrowUpRight } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_GROUPS,
  type MenuGroup,
} from "@/data/menu";
import { SITE_INFO } from "@/data/site";

export default function MenuClient() {
  const [activeGroup, setActiveGroup] = useState<"all" | MenuGroup>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return MENU_CATEGORIES.filter(
      (cat) => activeGroup === "all" || cat.group === activeGroup
    )
      .map((cat) => {
        if (!q) return cat;
        const matchingItems = cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            (item.description && item.description.toLowerCase().includes(q)) ||
            cat.title.toLowerCase().includes(q)
        );
        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeGroup, searchQuery]);

  const totalMatches = useMemo(
    () => filteredCategories.reduce((acc, c) => acc + c.items.length, 0),
    [filteredCategories]
  );

  return (
    <section className="bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Sticky Filter & Search Bar */}
        <div className="sticky top-[68px] sm:top-[72px] z-30 -mx-5 sm:-mx-8 lg:-mx-10 border-y border-ink/10 bg-ivory/95 px-5 py-4 sm:px-8 lg:px-10 backdrop-blur-md">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Group Tabs */}
            <div
              role="tablist"
              aria-label="Menu sections"
              className="flex flex-wrap items-center gap-2"
            >
              {MENU_GROUPS.map((group) => {
                const selected = activeGroup === group.id;
                return (
                  <button
                    key={group.id}
                    role="tab"
                    aria-selected={selected}
                    type="button"
                    onClick={() => setActiveGroup(group.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                      selected
                        ? "bg-canopy text-ivory shadow-sm"
                        : "border border-ink/15 bg-sand/50 text-ink hover:border-canopy/40"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, cocktails, grills..."
                aria-label="Search menu items"
                className="w-full rounded-full border border-ink/15 bg-white/80 py-2.5 pl-10 pr-9 text-sm text-ink placeholder:text-muted/70 focus:border-brass focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick-jump category pills */}
          {filteredCategories.length > 1 && (
            <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {filteredCategories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#cat-${cat.id}`}
                  className="shrink-0 rounded-full border border-ink/10 bg-ivory px-3 py-1 text-[11px] font-medium text-muted transition-colors hover:border-brass hover:text-canopy"
                >
                  {cat.title}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Tax Notice + Order CTA */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-brass/30 bg-sand/60 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-canopy">
              Pricing Note · {totalMatches} Offerings Displayed
            </p>
            <p className="text-sm text-muted">
              All listed prices are exclusive of VAT, Consumption Tax & Service
              Charge.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${SITE_INFO.contact.foodOrderTel}`}
              className="inline-flex items-center gap-2 rounded-full bg-canopy px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-moss"
            >
              <Phone className="h-3.5 w-3.5 text-brass-light" />
              <span>Order: {SITE_INFO.contact.foodOrderPhone}</span>
            </a>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-1.5 rounded-full border border-canopy px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-canopy transition-colors hover:bg-canopy hover:text-ivory"
            >
              <span>Book Table</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Menu Categories */}
        {filteredCategories.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <p className="font-display text-3xl text-ink">
              No dishes matched “{searchQuery}”
            </p>
            <p className="text-sm text-muted">
              Try searching for pasta, suya, platter, spritzer, or reset your
              filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveGroup("all");
              }}
              className="rounded-full bg-canopy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-16 sm:space-y-20">
            {filteredCategories.map((category) => (
              <section
                key={category.id}
                id={`cat-${category.id}`}
                className="scroll-mt-44"
              >
                <div className="mb-8 flex flex-col gap-2 border-b border-ink/15 pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="font-display text-3xl sm:text-4xl font-light text-canopy">
                      {category.title}
                    </h2>
                    {category.subtitle && (
                      <p className="text-sm text-muted mt-1">
                        {category.subtitle}
                      </p>
                    )}
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-brass font-medium">
                    {category.items.length}{" "}
                    {category.items.length === 1 ? "Item" : "Items"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
                  {category.items.map((item) => (
                    <article
                      key={`${category.id}-${item.name}`}
                      className="group flex flex-col justify-between rounded-xl border border-transparent bg-sand/30 p-4 sm:p-5 transition-all duration-200 hover:border-brass/35 hover:bg-sand/65"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl sm:text-2xl font-medium text-ink leading-snug">
                          {item.name}
                        </h3>
                        <span className="shrink-0 text-sm sm:text-base font-semibold text-canopy tabular-nums">
                          {item.price}
                        </span>
                      </div>

                      {item.description && (
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      )}
                      {item.note && (
                        <p className="mt-2 text-xs font-medium text-ember">
                          {item.note}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
