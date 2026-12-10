"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

import { useTripQuery } from "@/src/features/tours/api/get-trip";
import { useTripReviewsQuery } from "@/src/features/tours/api/get-reviews";
import type { Trip } from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import {
  extractIdFromSlug,
  generateSlug,
} from "@/src/features/tours/utils/slugify";

import { TripHeader } from "./trip-header";
import { TripGallery } from "./trip-gallery";
import { TripTitle } from "./trip-title";
import { TripDescription } from "./trip-description";
import { TripInclusions } from "./trip-inclusions";
import { TripHighlights } from "./trip-highlights";
import { TripBookingCard } from "./trip-booking-card";
import { TripReviews } from "./trip-reviews";

interface TripDetailsPageProps {
  slug: string;
  initialTrip?: Trip | null;
}

function ScrollReveal({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

function hasItems(items: string[] | undefined) {
  return (
    items?.some((item) => item.split("•").some((part) => part.trim())) ?? false
  );
}

export function TripDetailsPage({ slug, initialTrip }: TripDetailsPageProps) {
  const t = useTranslations("TripsPage.single.states");
  const singleT = useTranslations("TripsPage.single");
  const tripId = extractIdFromSlug(slug);

  const [highlightsOpen, setHighlightsOpen] = useState(true);
  const [inclusionsOpen, setInclusionsOpen] = useState(false);

  const {
    data: trip,
    isLoading: isTripLoading,
    error: tripError,
  } = useTripQuery(tripId as number, initialTrip ?? undefined);

  const { data: reviews = [] } = useTripReviewsQuery(tripId as number);

  useEffect(() => {
    if (trip && trip.name && tripId) {
      const expectedSlug = generateSlug(trip.id, trip.name);
      if (slug !== expectedSlug) {
        const newUrl =
          window.location.pathname.replace(slug, expectedSlug) +
          window.location.search;
        window.history.replaceState(null, "", newUrl);
      }
    }
  }, [trip, slug, tripId]);

  if (!tripId) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#F6F7F3]">
        <p className="text-xl font-semibold text-rose-500">
          {t("invalidUrl")}
        </p>
      </div>
    );
  }

  if (isTripLoading && !trip) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 bg-[#F6F7F3]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#075664] border-t-transparent" />
        <p className="text-sm font-medium text-[#888888]">{t("loading")}</p>
      </div>
    );
  }

  if (tripError || !trip) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 bg-[#F6F7F3] px-4 text-center">
        <p className="text-xl font-bold text-[#075664]">
          {t("loadErrorTitle")}
        </p>
        <p className="text-sm text-[#888888]">{t("loadErrorDescription")}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="cursor-pointer rounded-full bg-[#075664] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#087D89]"
        >
          {t("retry")}
        </button>
      </div>
    );
  }

  const averageRating = reviews.length
    ? reviews.reduce((acc, r) => acc + r.rate, 0) / reviews.length
    : 0;

  const destinationName =
    trip.destinationInfo?.name || t("defaultDestination");

  const showHighlights = hasItems(trip.highlights);
  const showInclusions = hasItems(trip.includes) || hasItems(trip.excludes);
  const allExpanded =
    (!showHighlights || highlightsOpen) && (!showInclusions || inclusionsOpen);

  const toggleExpandAll = () => {
    const next = !allExpanded;
    setHighlightsOpen(next);
    setInclusionsOpen(next);
  };

  return (
    <div className="min-h-screen bg-[#F6F7F3]">
      <TripHeader tripName={trip.name} destinationName={destinationName} />

      <main className="mx-auto w-full max-w-[1392px] px-5 pb-16 sm:px-8 lg:px-12">
        {/* Top Photo Showcase */}
        <ScrollReveal>
          <TripGallery images={trip.images} />
        </ScrollReveal>

        {/* 2-Column Main Layout: Left Details + Right Sticky Booking Summary */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_390px] lg:items-start">
          {/* Left Column */}
          <div className="flex min-w-0 flex-col gap-6">
            {/* Overview Card */}
            <ScrollReveal>
              <section className="rounded-[24px] border border-[#087D89]/40 bg-white p-6 sm:p-8">
                <TripTitle
                  trip={trip}
                  averageRating={averageRating}
                  totalReviews={reviews.length}
                />
                {trip.description && (
                  <TripDescription description={trip.description} />
                )}
              </section>
            </ScrollReveal>

            {/* Pricing Card */}
            <ScrollReveal>
              <section className="rounded-[24px] border border-[#087D89]/40 bg-white p-6 sm:p-8">
                <h2 className="font-heading text-[20px] sm:text-[22px] font-bold text-[#075664]">
                  {singleT("pricing.title")}
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="flex flex-col items-center justify-center rounded-[16px] bg-[#F6F7F3] px-4 py-5 text-center">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#075664]">
                      {singleT("pricing.adult")}
                    </span>
                    <strong className="font-heading mt-1.5 text-[24px] font-bold text-[#075664]">
                      {trip.adultPrice === 0
                        ? singleT("bookingCard.contactUs")
                        : formatPrice(trip.adultPrice, trip.currencyName)}
                    </strong>
                    <span className="mt-1 text-[12px] text-[#075664]">
                      {singleT("pricing.adultAge")}
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center rounded-[16px] bg-[#F6F7F3] px-4 py-5 text-center">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#075664]">
                      {singleT("pricing.child")}
                    </span>
                    <strong className="font-heading mt-1.5 text-[24px] font-bold text-[#075664]">
                      {trip.childPrice === 0
                        ? singleT("pricing.free")
                        : formatPrice(trip.childPrice, trip.currencyName)}
                    </strong>
                    <span className="mt-1 text-[12px] text-[#075664]">
                      {singleT("pricing.childAge")}
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center rounded-[16px] bg-[#F6F7F3] px-4 py-5 text-center">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#075664]">
                      {singleT("pricing.infant")}
                    </span>
                    <strong className="font-heading mt-1.5 text-[24px] font-bold text-[#075664]">
                      {singleT("pricing.free")}
                    </strong>
                    <span className="mt-1 text-[12px] text-[#075664]">
                      {singleT("pricing.infantAge")}
                    </span>
                  </div>
                </div>
              </section>
            </ScrollReveal>

            {/* Trip Details Accordions Card */}
            {(showHighlights || showInclusions) && (
              <ScrollReveal>
                <section className="rounded-[24px] border border-[#087D89]/40 bg-white p-6 sm:p-8">
                  <div className="mb-5 flex items-center gap-3">
                    <h2 className="font-heading text-[20px] sm:text-[22px] font-bold text-[#075664]">
                      {singleT("detailsTitle")}
                    </h2>
                    <button
                      type="button"
                      onClick={toggleExpandAll}
                      className="text-[13px] font-medium text-[#075664] transition-colors hover:text-[#087D89] cursor-pointer"
                    >
                      {allExpanded
                        ? singleT("collapseAll")
                        : singleT("expandAll")}
                    </button>
                  </div>

                  <div className="flex flex-col gap-4">
                    {showHighlights && (
                      <TripHighlights
                        highlights={trip.highlights}
                        isOpen={highlightsOpen}
                        onToggle={() => setHighlightsOpen((prev) => !prev)}
                      />
                    )}
                    {showInclusions && (
                      <TripInclusions
                        includes={trip.includes}
                        excludes={trip.excludes}
                        isOpen={inclusionsOpen}
                        onToggle={() => setInclusionsOpen((prev) => !prev)}
                      />
                    )}
                  </div>
                </section>
              </ScrollReveal>
            )}
          </div>

          {/* Right Sticky Booking Summary */}
          <aside className="lg:sticky lg:top-24">
            <ScrollReveal>
              <TripBookingCard trip={trip} />
            </ScrollReveal>
          </aside>
        </div>

        {/* Full-Width Reviews & Add Review */}
        <ScrollReveal>
          <TripReviews tripId={trip.id} reviews={reviews} />
        </ScrollReveal>
      </main>
    </div>
  );
}
