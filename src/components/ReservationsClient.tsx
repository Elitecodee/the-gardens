"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  ArrowUpRight,
  Calendar,
  Users,
} from "lucide-react";
import { SITE_INFO, VENUE_SPACES } from "@/data/site";

type InquiryType = "table" | "event";

interface SubmissionSummary {
  reference: string;
  inquiryType: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  space: string;
  message: string;
}

export default function ReservationsClient() {
  const searchParams = useSearchParams();
  const initialType: InquiryType =
    searchParams.get("type") === "event" ? "event" : "table";
  const initialSpace = searchParams.get("space") || "The Deck";

  const [inquiryType, setInquiryType] = useState<InquiryType>(initialType);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(initialType === "event" ? "50" : "4");
  const [space, setSpace] = useState(initialSpace);
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<SubmissionSummary | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    setServerError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          firstName,
          lastName,
          email,
          phone,
          date,
          time,
          guests,
          space,
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setErrors(data.errors || {});
        setServerError(
          data.message || "Please check your details and try again."
        );
        return;
      }

      setConfirmed({
        reference: data.reference,
        ...data.summary,
      });
    } catch {
      setServerError(
        "Unable to submit right now. You can also confirm instantly via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsAppHref = (s: SubmissionSummary) => {
    const text = [
      `Hello The Garden Ikoyi!`,
      `Ref: ${s.reference}`,
      `Type: ${s.inquiryType === "event" ? "Private Event Enquiry" : "Table Reservation"}`,
      `Name: ${s.name}`,
      `Date & Time: ${s.date} at ${s.time}`,
      `Guests: ${s.guests}`,
      `Preferred Space: ${s.space}`,
      `Phone: ${s.phone}`,
      s.message ? `Notes: ${s.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${SITE_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  return (
    <section className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Reservation & Event Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-ink/10 bg-white/80 p-6 sm:p-10 shadow-[0_20px_50px_rgba(17,34,26,0.06)]">
              {confirmed ? (
                <div className="space-y-6 py-4">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-canopy/10 text-canopy">
                    <CheckCircle2 className="h-7 w-7 text-brass" />
                  </div>
                  <div className="space-y-2">
                    <p className="editorial-kicker text-brass">
                      Request Prepared · Ref {confirmed.reference}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-light text-ink">
                      Thank You, {confirmed.name}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-muted">
                      Your{" "}
                      {confirmed.inquiryType === "event"
                        ? "private event enquiry"
                        : "table reservation request"}{" "}
                      for <strong>{confirmed.guests} guest(s)</strong> on{" "}
                      <strong>{confirmed.date}</strong> ({confirmed.space}) has
                      been validated. Tap below to send it directly to our
                      Ikoyi Reservations Desk on WhatsApp for immediate
                      confirmation.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-ink/10 bg-sand/50 p-5 text-sm space-y-2">
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Preferred Space</span>
                      <span className="font-medium text-ink">
                        {confirmed.space}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Date & Time</span>
                      <span className="font-medium text-ink">
                        {confirmed.date} · {confirmed.time}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Contact</span>
                      <span className="font-medium text-ink">
                        {confirmed.phone}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppHref(confirmed)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-canopy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-moss"
                    >
                      <MessageCircle className="h-4 w-4 text-brass-light" />
                      <span>Confirm via WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmed(null)}
                      className="rounded-full border border-ink/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:border-canopy"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-2">
                    <p className="editorial-kicker text-brass">
                      We Would Love to Host You
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-light text-ink">
                      Request a Booking
                    </h2>
                  </div>

                  {/* Inquiry Type Switcher */}
                  <div
                    role="radiogroup"
                    aria-label="Booking type"
                    className="grid grid-cols-2 gap-3 rounded-2xl bg-sand/70 p-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setInquiryType("table");
                        if (Number(guests) > 20) setGuests("4");
                      }}
                      className={`flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                        inquiryType === "table"
                          ? "bg-canopy text-ivory shadow-sm"
                          : "text-ink/75 hover:text-ink"
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Table Dining</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInquiryType("event");
                        if (Number(guests) < 15) setGuests("50");
                      }}
                      className={`flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                        inquiryType === "event"
                          ? "bg-canopy text-ivory shadow-sm"
                          : "text-ink/75 hover:text-ink"
                      }`}
                    >
                      <Users className="h-3.5 w-3.5" />
                      <span>Private Event</span>
                    </button>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-ember/40 bg-ember/10 px-4 py-3 text-sm text-ember"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 mb-2"
                      >
                        First Name *
                      </label>
                      <input
                        id="firstName"
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="e.g. Amara"
                        className="w-full rounded-xl border border-ink/15 bg-ivory/60 px-4 py-3 text-sm text-ink focus:border-brass focus:bg-white focus:outline-none"
                      />
                      {errors.firstName && (
                        <p className="mt-1.5 text-xs text-ember">
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 mb-2"
                      >
                        Last Name *
                      </label>
                      <input
                        id="lastName"
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="e.g. Okafor"
                        className="w-full rounded-xl border border-ink/15 bg-ivory/60 px-4 py-3 text-sm text-ink focus:border-brass focus:bg-white focus:outline-none"
                      />
                      {errors.lastName && (
                        <p className="mt-1.5 text-xs text-ember">
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-ink/15 bg-ivory/60 px-4 py-3 text-sm text-ink focus:border-brass focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-ember">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 mb-2"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="w-full rounded-xl border border-ink/15 bg-ivory/60 px-4 py-3 text-sm text-ink focus:border-brass focus:bg-white focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-ember">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="date"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 mb-2"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="date"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-ink/15 bg-ivory/60 px-4 py-3 text-sm text-ink focus:border-brass focus:bg-white focus:outline-none"
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-ember">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="time"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 mb-2"
                      >
                        Preferred Time
                      </label>
                      <input
                        id="time"
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full rounded-xl border border-ink/15 bg-ivory/60 px-4 py-3 text-sm text-ink focus:border-brass focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 mb-2"
                      >
                        Guests *
                      </label>
                      <input
                        id="guests"
                        type="number"
                        min={1}
                        max={500}
                        required
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full rounded-xl border border-ink/15 bg-ivory/60 px-4 py-3 text-sm text-ink focus:border-brass focus:bg-white focus:outline-none"
                      />
                      {errors.guests && (
                        <p className="mt-1.5 text-xs text-ember">
                          {errors.guests}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="space"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 mb-2"
                    >
                      Preferred Space
                    </label>
                    <select
                      id="space"
                      value={space}
                      onChange={(e) => setSpace(e.target.value)}
                      className="w-full rounded-xl border border-ink/15 bg-ivory/60 px-4 py-3 text-sm text-ink focus:border-brass focus:bg-white focus:outline-none"
                    >
                      {VENUE_SPACES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} — {s.capacity}
                        </option>
                      ))}
                      <option value="No Preference">
                        No Preference (Best Available)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 mb-2"
                    >
                      Special Requests or Event Details
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Occasion, dietary preferences, seating requests, or event setup details..."
                      className="w-full rounded-xl border border-ink/15 bg-ivory/60 px-4 py-3 text-sm text-ink focus:border-brass focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-canopy px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:bg-moss disabled:opacity-60"
                  >
                    {submitting
                      ? "Preparing Your Request..."
                      : inquiryType === "event"
                      ? "Submit Event Enquiry"
                      : "Make Reservation"}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Direct Contact, Hours & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-canopy p-7 sm:p-9 text-ivory space-y-6">
              <div>
                <p className="editorial-kicker text-brass-light">
                  Direct Concierge
                </p>
                <h3 className="font-display text-3xl font-light mt-1">
                  Prefer Instant Assistance?
                </h3>
                <p className="text-sm text-ivory/75 mt-2 leading-relaxed">
                  Reach our hospitality and events desk directly on WhatsApp or
                  by phone during operating hours.
                </p>
              </div>

              <a
                href={`https://wa.me/${SITE_INFO.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-brass px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-canopy transition-colors hover:bg-ivory"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Message Us on WhatsApp</span>
              </a>

              <div className="space-y-4 border-t border-ivory/15 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-brass-light mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-ivory/55">
                      Events & Reservations
                    </p>
                    <a
                      href={`tel:${SITE_INFO.contact.eventsTel}`}
                      className="text-ivory hover:text-brass-light"
                    >
                      {SITE_INFO.contact.eventsPhone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-brass-light mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-ivory/55">
                      Food Orders
                    </p>
                    <a
                      href={`tel:${SITE_INFO.contact.foodOrderTel}`}
                      className="text-ivory hover:text-brass-light"
                    >
                      {SITE_INFO.contact.foodOrderPhone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-brass-light mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-ivory/55">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_INFO.contact.email}`}
                      className="text-ivory hover:text-brass-light break-all"
                    >
                      {SITE_INFO.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-ink/10 bg-sand/60 p-7 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brass shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-2xl font-medium text-ink">
                    Visit The Garden
                  </h3>
                  <p className="text-sm text-muted mt-1">
                    {SITE_INFO.address.full}
                  </p>
                  <a
                    href={SITE_INFO.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.15em] text-canopy hover:text-brass"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="h-px bg-ink/10" />

              <div className="space-y-2.5">
                <p className="editorial-kicker text-brass flex items-center gap-2 text-[11px]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Opening Hours</span>
                </p>
                {SITE_INFO.hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted">{h.days}</span>
                    <span className="font-medium text-ink">{h.time}</span>
                  </div>
                ))}
              </div>

              <div className="overflow-hidden rounded-2xl border border-canopy/15 pt-1">
                <iframe
                  title="The Garden Ikoyi — No. 8 Bayo Kuku Road, Ikoyi, Lagos"
                  src="https://maps.google.com/maps?q=No%208%20Bayo%20Kuku%20Road%2C%20Ikoyi%2C%20Lagos%2C%20Nigeria&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-52 w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
