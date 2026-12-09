"use client";

import { Clock, MapPin, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import type { Trip } from "@/src/features/tours/types/trip";
import { formatTripDuration } from "@/src/features/tours/utils/format-trip-duration";

const WEEKDAY_INDEX: Record<string, number> = {
  sunday: 0,
  dimanche: 0,
  sonntag: 0,
  воскресенье: 0,
  monday: 1,
  lundi: 1,
  montag: 1,
  понедельник: 1,
  tuesday: 2,
  mardi: 2,
  dienstag: 2,
  вторник: 2,
  wednesday: 3,
  mercredi: 3,
  mittwoch: 3,
  среда: 3,
  thursday: 4,
  jeudi: 4,
  donnerstag: 4,
  четверг: 4,
  friday: 5,
  vendredi: 5,
  freitag: 5,
  пятница: 5,
  saturday: 6,
  samedi: 6,
  samstag: 6,
  суббота: 6,
};

interface TripTitleProps {
  trip: Trip;
  averageRating: number;
  totalReviews: number;
}

export function TripTitle({
  trip,
  averageRating,
  totalReviews,
}: TripTitleProps) {
  const locale = useLocale();
  const titleT = useTranslations("TripsPage.single.title");
  const quickT = useTranslations("TripsPage.single.quickInfo");

  const destinationName =
    trip.destinationInfo?.name || titleT("defaultDestination");

  const daysString =
    trip.availableDays.length === 7
      ? quickT("daily")
      : trip.availableDays
          .map((day) => {
            const dayIndex = WEEKDAY_INDEX[day.trim().toLocaleLowerCase()];
            return dayIndex === undefined
              ? day
              : new Intl.DateTimeFormat(locale, { weekday: "short" }).format(
                  new Date(Date.UTC(2024, 0, 7 + dayIndex)),
                );
          })
          .join(", ");

  return (
    <div className="flex flex-col">
      {/* Title + Category Badge */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="font-heading text-[26px] sm:text-[32px] font-bold leading-[1.2] tracking-[-0.02em] text-[#075664]">
          {trip.name}
        </h1>

        {trip.tripTypeName && (
          <span className="inline-flex shrink-0 items-center rounded-full bg-[#8ED5D6]/65 px-4 py-1.5 text-[13px] font-semibold text-[#075664]">
            {trip.tripTypeName.trim()}
          </span>
        )}
      </div>

      {/* Location + Rating */}
      <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[13px] sm:text-[14px] text-[#888888]">
        <div className="flex items-center gap-1.5 text-[#075664]">
          <MapPin size={15} className="text-[#087D89]" />
          <span>
            {destinationName}, {titleT("country")}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Star size={15} className="fill-[#F2B632] text-[#F2B632]" />
          <span className="font-bold text-[#075664]">
            {averageRating > 0 ? averageRating.toFixed(1) : "5.0"}
          </span>
          <span>({titleT("reviewCount", { count: totalReviews })})</span>
        </div>
      </div>

      {/* Quick Specs Boxes */}
      <div
        className={`mt-6 grid grid-cols-2 gap-3.5 ${
          trip.timeFrom ? "sm:grid-cols-4" : "sm:grid-cols-3"
        }`}
      >
        <div className="flex flex-col items-center justify-center rounded-[14px] bg-[#F6F7F3] px-3 py-4 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Trips/tripdetails/Vector.svg"
            alt=""
            aria-hidden="true"
            className="mb-2 size-4"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#888888]">
            {quickT("duration")}
          </span>
          <span className="mt-1 text-[13px] sm:text-[14px] font-bold text-[#075664]">
            {formatTripDuration(
              trip.durationValue,
              trip.durationTypeName,
              locale,
            )}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center rounded-[14px] bg-[#F6F7F3] px-3 py-4 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Trips/tripdetails/Vector%20(1).svg"
            alt=""
            aria-hidden="true"
            className="mb-2 size-4"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#888888]">
            {quickT("availability")}
          </span>
          <span className="mt-1 text-[13px] sm:text-[14px] font-bold text-[#075664]">
            {daysString}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center rounded-[14px] bg-[#F6F7F3] px-3 py-4 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Trips/tripdetails/pajamas_issue-type-objective.svg"
            alt=""
            aria-hidden="true"
            className="mb-2 size-4"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#888888]">
            {quickT("tourType")}
          </span>
          <span className="mt-1 text-[13px] sm:text-[14px] font-bold text-[#075664]">
            {trip.tripTypeName || quickT("defaultTourType")}
          </span>
        </div>

        {trip.timeFrom && (
          <div className="flex flex-col items-center justify-center rounded-[14px] bg-[#F6F7F3] px-3 py-4 text-center">
            <Clock size={16} className="mb-2 text-[#087D89]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#888888]">
              {quickT("departure")}
            </span>
            <span className="mt-1 text-[13px] sm:text-[14px] font-bold text-[#075664]">
              {trip.timeFrom}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
