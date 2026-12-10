"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { useTripTypesQuery } from "@/src/features/categories/api/get-trip-types";
import { useTripsQuery } from "@/src/features/tours/api/get-trips";
import { TourCard } from "@/src/features/tours/components/tour-card";

export function ToursSection() {
  const t = useTranslations("Tours");
  const [selectedTypeId, setSelectedTypeId] = useState<number | undefined>(
    undefined,
  );

  const { data: tripTypes } = useTripTypesQuery();
  const { data: trips, isLoading } = useTripsQuery({
    pageSize: 6,
    typeId: selectedTypeId,
  });

  const visibleTrips = trips ? trips.slice(0, 6) : [];

  return (
    <section
      id="tours"
      className="relative overflow-hidden bg-[#087D89] py-[56px] sm:py-[72px] lg:py-[96px]"
    >
        <img
          src="/Home/BestSelling/Frame%20(1).svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-0 sm:left-0 bottom-0 sm:-bottom-0 lg:bottom-10 w-[160px] h-auto select-none"
        />
      <div className="relative mx-auto w-full max-w-[1392px]">
        {/* Top-Left Decorative Map SVG (Desktop) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}


        {/* Top-Right Decorative Mountain & Sun SVG */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Home/BestSelling/Frame.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-2 sm:right-8 lg:right-12 -top-15 sm:top-0 w-[96px] sm:w-[130px] lg:w-[155px] h-auto select-none"
        />

        {/* Centered Heading Block */}
        <div className="relative z-10 mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <h2 className="font-heading text-[24.08px] sm:text-[36px] lg:text-[38px] font-bold leading-[1.15] tracking-[-0.02em] text-white">
            {t("title")}
          </h2>

          <p className="font-sans mx-auto mt-3 text-[12.5px] sm:text-[17px] leading-[1.55] text-white">
            {t("subtitle")}
          </p>
        </div>

        {/* Filter Pills Row (Horizontal scroll on mobile, centered wrap on desktop) */}
        <div
          className="w-full mt-8 sm:mt-10 flex items-center gap-3 overflow-x-auto no-scrollbar px-5 sm:px-8 lg:px-12 lg:flex-wrap lg:justify-start"
          aria-label="Filter tours"
        >
          <button
            type="button"
            onClick={() => setSelectedTypeId(undefined)}
            className={`shrink-0 rounded-full px-6 py-2.5 text-[14px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              selectedTypeId === undefined
                ? "bg-[#075664] text-white"
                : "bg-white text-[#075664] hover:bg-white border border-[#8ED5D6]"
            }`}
          >
            {t("allTrips")}
          </button>

          {tripTypes?.map((type) => {
            const isActive = selectedTypeId === type.id;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => setSelectedTypeId(type.id)}
                className={`shrink-0 rounded-full px-6 py-2.5 text-[14px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-[#063E42] text-white"
                    : "bg-white text-[#075664] hover:bg-white/90"
                }`}
              >
                {type.name.trim()}
              </button>
            );
          })}
        </div>

        {/* Cards Grid Container */}
        <div className="mt-8 sm:mt-10 px-5 sm:px-8 lg:px-12">
          {/* Loading Skeleton */}
          {isLoading && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-[420px] rounded-[24px] bg-white animate-pulse"
                />
              ))}
            </div>
          )}

          {/* 3-Column Tour Grid (centered when fewer than 3 items) */}
          {!isLoading && visibleTrips.length > 0 && (
            <div
              className={
                visibleTrips.length === 1
                  ? "mx-auto grid max-w-[420px] grid-cols-1 gap-6"
                  : visibleTrips.length === 2
                    ? "mx-auto grid max-w-[860px] grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7"
                    : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
              }
            >
              {visibleTrips.map((trip) => (
                <TourCard key={trip.id} trip={trip} variant="bestselling" />
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && visibleTrips.length === 0 && (
            <div className="rounded-[22px] border border-white/20 bg-white/10 py-16 text-center text-white/90">
              <p className="text-base">{t("noTours")}</p>
            </div>
          )}
        </div>

        {/* View More Outline Pill CTA */}
        <div className="mt-10 sm:mt-12 flex justify-center px-5">
          <Link
            href={selectedTypeId ? `/trips?typeId=${selectedTypeId}` : "/trips"}
            className="inline-flex items-center justify-center rounded-full border border-white px-12 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-[#075664]"
          >
            {t("viewMore")}
          </Link>
        </div>
      </div>
    </section>
  );
}
