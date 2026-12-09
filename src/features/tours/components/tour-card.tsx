"use client";

import { MapPin, Clock, Heart, ShoppingCart } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { AppImage } from "@/src/shared/components/app-image";
import { Link } from "@/src/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useState, useSyncExternalStore } from "react";

import type { Trip } from "@/src/features/tours/types/trip";
import { generateTripSlug } from "@/src/features/tours/utils/slugify";
import { useSavedTripsStore } from "@/src/store/use-saved-trips-store";
import { useCartStore } from "@/src/store/use-cart-store";
import { AvailabilityModal } from "@/src/features/tours/components/single/availability-modal";
import type { AppLocale } from "@/src/i18n/locales";

const emptySubscribe = () => () => {};

interface TourCardProps {
  trip: Trip;
  variant?: "default" | "bestselling" | "trips";
}

export function TourCard({ trip, variant = "default" }: TourCardProps) {
  const queryClient = useQueryClient();
  const locale = useLocale() as AppLocale;
  const t = useTranslations("Tours");

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [isAvailabilityOpen, setIsAvailabilityOpen] = useState(false);

  const isSaved = useSavedTripsStore((state) => state.isTripSaved(trip.id));
  const toggleSaveTrip = useSavedTripsStore((state) => state.toggleSaveTrip);

  const cartItems = useCartStore((state) => state.items);
  const isInCart = mounted && cartItems.some((item) => item.trip.id === trip.id);

  const primaryImage =
    trip.images.find((img) => img.isPrimary) || trip.images[0];

  const tripUrl = `/trips/${generateTripSlug(trip.id, trip.name)}`;

  const cleanDescription = (trip.description || "")
    .replace(/[#*_`~>[\]]/g, "")
    .trim();

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveTrip(trip);
  };

  const handleCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAvailabilityOpen(true);
  };

  const seedTripCache = () => {
    queryClient.setQueryData(["trip", locale, trip.id], trip);
  };

  const formattedPrice =
    trip.adultPrice > 0 ? `€${trip.adultPrice}` : null;

  if (variant === "bestselling" || variant === "trips") {
    const isTrips = variant === "trips";
    return (
      <>
        <article
          className={`group relative flex h-full w-full flex-col overflow-hidden bg-white p-3.5 sm:p-4 transition-transform duration-200 hover:-translate-y-1 ${
            isTrips
              ? "rounded-[24px] border border-[#dfe9e6] shadow-[0_8px_24px_rgba(7,86,100,0.06)]"
              : "rounded-[22px] shadow-[0_10px_28px_rgba(0,0,0,0.12)]"
          }`}
        >
          <Link
            href={tripUrl}
            onClick={seedTripCache}
            onMouseEnter={seedTripCache}
            aria-label={trip.name}
            className="absolute inset-0 z-10"
          />

          {/* Rounded Inner Image */}
          <div className="relative h-[205px] sm:h-[215px] w-full shrink-0 overflow-hidden rounded-[16px] bg-[#c6dfd9]">
            <AppImage
              src={primaryImage?.imageUrl}
              alt={trip.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Top-left Destination Badge */}
            <div className="pointer-events-none absolute top-3 left-3 z-10">
              <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-[12px] font-semibold text-[#075664] shadow-xs">
                {trip.destinationInfo?.name?.trim() || "Hurghada"}
              </span>
            </div>
          </div>

          {/* Card Content */}
          <div className="flex flex-1 flex-col pt-3.5 px-1 pb-1">
            {/* Category Label */}
            <div className="flex items-center justify-between gap-2 text-[13px]">
              <span className="font-semibold text-[#087D89] truncate">
                {trip.tripTypeName?.trim() || t("featuredTrip")}
              </span>
            </div>

            {/* Trip Title */}
            <h3 className="font-heading mt-1.5 text-[18px] sm:text-[19px] font-bold leading-[1.3] text-[#075664] line-clamp-2 transition-colors group-hover:text-[#087D89]">
              {trip.name}
            </h3>

            {/* Price Block */}
            <div className="mt-auto pt-4">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#888888]">
                {t("from")}
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                {formattedPrice ? (
                  <>
                    <strong className="font-heading text-[24px] font-bold leading-none text-[#075664]">
                      {formattedPrice}
                    </strong>
                    <span className="text-[13px] font-normal text-[#888888]">
                      / {t("perPerson")}
                    </span>
                  </>
                ) : (
                  <strong className="font-heading text-base font-bold text-[#075664]">
                    {t("contactForPrice")}
                  </strong>
                )}
              </div>
            </div>

            {/* Dual Action Buttons */}
            <div className="relative z-20 mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCartClick}
                aria-label={t("checkAvailability")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2.5 text-[13px] sm:text-[14px] font-semibold transition-colors cursor-pointer ${
                  isInCart
                    ? "border-[#087D89] bg-[#f0f6f3] text-[#075664]"
                    : "border-[#075664] bg-white text-[#075664] hover:bg-[#075664]/5"
                }`}
              >
                <ShoppingCart size={15} strokeWidth={1.8} aria-hidden="true" />
                <span className="truncate">{t("addToCart")}</span>
              </button>

              <Link
                href={tripUrl}
                onClick={seedTripCache}
                onMouseEnter={seedTripCache}
                className="inline-flex items-center justify-center rounded-full bg-[#F2B632] px-3 py-2.5 text-[13px] sm:text-[14px] font-bold text-[#075664] transition-colors hover:bg-[#e5a825]"
              >
                {t("bookNow")}
              </Link>
            </div>
          </div>
        </article>

        <AvailabilityModal
          trip={trip}
          isOpen={isAvailabilityOpen}
          onClose={() => setIsAvailabilityOpen(false)}
        />
      </>
    );
  }

  return (
    <>
      <article className="group relative flex flex-col h-full w-full cursor-pointer overflow-hidden rounded-[22px] border border-[#e1e9e4] bg-white transition-all duration-200 hover:shadow-[0_12px_30px_rgba(22,72,68,0.07)] hover:-translate-y-[3px]">
        <Link
          href={tripUrl}
          onClick={seedTripCache}
          onMouseEnter={seedTripCache}
          aria-label={trip.name}
          className="absolute inset-0 z-10"
        />

        {/* Top Image Container (.tourpic) */}
        <div className="relative h-[240px] sm:h-[220px] lg:h-[248px] w-full shrink-0 overflow-hidden bg-[#c6dfd9]">
          <AppImage
            src={primaryImage?.imageUrl}
            alt={trip.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Top-left Pill Tag (.tag) */}
          <div className="absolute top-[17px] left-[17px] z-10 pointer-events-none">
            <span className="inline-flex items-center rounded-full bg-white px-3 py-[7px] text-[11px] font-bold text-[#063e42] shadow-xs">
              {trip.tripTypeName?.trim() || t("featuredTrip")}
            </span>
          </div>

          {/* Heart / Saved Toggle Button */}
          <button
            type="button"
            onClick={handleHeartClick}
            aria-label={
              mounted && isSaved ? t("unsaveTrip") : t("saveTrip")
            }
            className="absolute top-4 right-4 z-20 size-9 rounded-full bg-black/25 backdrop-blur-[2px] flex items-center justify-center text-white transition-all hover:bg-black/45 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <Heart
              className={`size-[18px] transition-colors ${
                mounted && isSaved
                  ? "fill-red-500 text-red-500"
                  : "text-white fill-none stroke-[2.1]"
              }`}
            />
          </button>
        </div>

        {/* Content Area (.tourbody) */}
        <div className="flex flex-1 flex-col p-[19px] lg:p-[23px]">
          {/* Metadata Row (.tourmeta) */}
          <div className="mb-2 flex items-center gap-3 text-[13px] text-[#607476]">
            <div className="flex items-center gap-1.5 truncate">
              <MapPin className="size-3.5 shrink-0 text-[#075c61]" />
              <span className="truncate">{trip.destinationInfo?.name || "Hurghada"}</span>
            </div>
            {trip.durationValue > 0 && (
              <div className="flex items-center gap-1.5 shrink-0">
                <Clock className="size-3.5 shrink-0 text-[#075c61]" />
                <span>
                  {trip.durationValue} {trip.durationTypeName}
                </span>
              </div>
            )}
          </div>

          {/* Trip Title */}
          <h3 className="font-heading mb-2.5 text-[20px] lg:text-[23px] font-extrabold leading-[1.3] tracking-[-0.025em] text-[#123739] line-clamp-2 group-hover:text-[#075c61] transition-colors">
            {trip.name}
          </h3>

          {/* Description snippet */}
          <p className="mb-5 text-sm leading-relaxed text-[#607476] line-clamp-2">
            {cleanDescription || t("defaultDescription")}
          </p>

          {/* Bottom Row (.tourfoot) */}
          <div className="mt-auto flex items-end justify-between gap-2 border-t border-[#edf0ef] pt-5">
            <div>
              <small className="block text-[11px] leading-[1.4] text-[#607476]">
                {t("from")}
              </small>
              <div className="flex items-baseline gap-1">
                {formattedPrice ? (
                  <>
                    <strong className="font-heading text-[26px] lg:text-[31px] font-extrabold leading-[1.1] tracking-[-0.05em] text-[#075c61]">
                      {formattedPrice}
                    </strong>
                    <span className="text-[11px] text-[#607476]">
                      {t("perPerson")}
                    </span>
                  </>
                ) : (
                  <strong className="font-heading text-lg font-extrabold text-[#075c61] leading-tight">
                    {t("contactForPrice")}
                  </strong>
                )}
              </div>
            </div>

            <div className="relative z-20 flex items-center gap-2">
              {/* Add to Cart Icon Button */}
              <button
                type="button"
                onClick={handleCartClick}
                aria-label={t("checkAvailability")}
                title={t("checkAvailability")}
                className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer active:scale-95 ${
                  isInCart
                    ? "border-[#075c61] bg-[#f0f6f3] text-[#075c61]"
                    : "border-[#dfe9e6] bg-white text-[#123739] hover:border-[#075c61] hover:text-[#075c61] hover:bg-[#f0f6f3]"
                }`}
              >
                <ShoppingCart size={17} />
                {isInCart && (
                  <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#efa153] ring-2 ring-white" />
                )}
              </button>

              {/* Book Now Link */}
              <Link
                href={tripUrl}
                onClick={seedTripCache}
                onMouseEnter={seedTripCache}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#075c61] px-4 sm:px-[18px] py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-200 hover:bg-[#08484d] active:scale-95 cursor-pointer"
              >
                <span>{t("bookNow")}</span>
                <span className="text-base leading-none" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Availability Modal Triggered from Card */}
      <AvailabilityModal
        trip={trip}
        isOpen={isAvailabilityOpen}
        onClose={() => setIsAvailabilityOpen(false)}
      />
    </>
  );
}
