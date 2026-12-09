"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Calendar, Check, Minus, Plus } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { useRouter } from "@/src/i18n/navigation";
import { useCartStore } from "@/src/store/use-cart-store";
import type { Trip } from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { AvailabilityDatePicker } from "./availability-date-picker";

interface TripBookingCardProps {
  trip: Trip;
}

export function TripBookingCard({ trip }: TripBookingCardProps) {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations("TripsPage.single.bookingCard");
  const modalT = useTranslations("TripsPage.bookingModal");
  const addItem = useCartStore((state) => state.addItem);

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [adultCount, setAdultCount] = useState(1);
  const [childCount, setChildCount] = useState(0);
  const [dateError, setDateError] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(e.target as Node)
      ) {
        setIsDateOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const adultTotal = adultCount * trip.adultPrice;
  const childTotal = childCount * trip.childPrice;
  const totalAmount = adultTotal + childTotal;

  const formattedSelectedDate = selectedDate
    ? selectedDate.toLocaleDateString(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : modalT("selectDatePlaceholder");

  const handleProceedToCheckout = () => {
    if (!selectedDate) {
      setDateError(true);
      setIsDateOpen(true);
      return;
    }

    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
    const day = String(selectedDate.getDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${day}`;

    addItem({
      id: `${trip.id}-${dateStr}`,
      trip,
      date: dateStr,
      adultCount,
      childCount,
    });

    router.push("/checkout");
  };

  return (
    <div className="rounded-[24px] border border-[#087D89]/40 bg-white p-6">
      {/* Title */}
      <h2 className="font-heading text-[20px] sm:text-[22px] font-bold text-[#075664]">
        {t("summaryTitle")}
      </h2>

      {/* Date Selector */}
      <div className="relative mt-4" ref={datePickerRef}>
        <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#888888]">
          {t("selectYourDates")}
        </span>

        <button
          type="button"
          onClick={() => {
            setIsDateOpen((prev) => !prev);
            setDateError(false);
          }}
          className={`mt-2 flex h-[44px] w-full items-center justify-between rounded-[12px] border bg-[#F6F7F3] px-3.5 text-[14px] font-medium transition-colors cursor-pointer ${
            dateError
              ? "border-rose-500 text-rose-600"
              : "border-[#dfe9e6] text-[#075664] hover:border-[#087D89]"
          }`}
        >
          <span className="truncate">{formattedSelectedDate}</span>
          <Calendar size={16} className="shrink-0 text-[#075664]" />
        </button>

        {isDateOpen && (
          <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-[18px] border border-[#dfe9e6] bg-white p-3 shadow-[0_14px_36px_rgba(7,86,100,0.16)]">
            <AvailabilityDatePicker
              availableDays={trip.availableDays}
              selectedDate={selectedDate}
              onDateSelect={(date) => {
                setSelectedDate(date);
                setDateError(false);
                setIsDateOpen(false);
              }}
            />
          </div>
        )}

        <div className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[#087D89]">
          <Check size={14} strokeWidth={2.5} aria-hidden="true" />
          <span>{t("freeCancellation")}</span>
        </div>
      </div>

      {/* Travelers Steppers */}
      <div className="mt-4 flex flex-col gap-3 border-t border-[#dfe9e6] pt-4">
        {/* Adults */}
        <div className="flex items-center justify-between gap-2">
          <div className="text-[14px]">
            <span className="font-bold text-[#075664]">{t("adultsLabel")}</span>{" "}
            <span className="text-[#888888]">
              ({formatPrice(trip.adultPrice, trip.currencyName)} × {adultCount})
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setAdultCount((c) => Math.max(1, c - 1))}
              aria-label={t("decreaseAdults")}
              disabled={adultCount <= 1}
              className="grid size-7 place-items-center rounded-full border border-[#888888]/70 text-[#075664] transition-colors hover:border-[#075664] disabled:opacity-40 cursor-pointer"
            >
              <Minus size={13} strokeWidth={2.2} />
            </button>
            <span className="w-4 text-center text-[14px] font-bold text-[#075664] tabular-nums">
              {adultCount}
            </span>
            <button
              type="button"
              onClick={() => setAdultCount((c) => c + 1)}
              aria-label={t("increaseAdults")}
              className="grid size-7 place-items-center rounded-full border border-[#888888]/70 text-[#075664] transition-colors hover:border-[#075664] cursor-pointer"
            >
              <Plus size={13} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        {/* Children */}
        <div className="flex items-center justify-between gap-2">
          <div className="text-[14px]">
            <span className="font-bold text-[#075664]">
              {t("childrenLabel")}
            </span>{" "}
            <span className="text-[#888888]">
              ({formatPrice(trip.childPrice, trip.currencyName)} × {childCount})
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setChildCount((c) => Math.max(0, c - 1))}
              aria-label={t("decreaseChildren")}
              disabled={childCount <= 0}
              className="grid size-7 place-items-center rounded-full border border-[#888888]/70 text-[#075664] transition-colors hover:border-[#075664] disabled:opacity-40 cursor-pointer"
            >
              <Minus size={13} strokeWidth={2.2} />
            </button>
            <span className="w-4 text-center text-[14px] font-bold text-[#075664] tabular-nums">
              {childCount}
            </span>
            <button
              type="button"
              onClick={() => setChildCount((c) => c + 1)}
              aria-label={t("increaseChildren")}
              className="grid size-7 place-items-center rounded-full border border-[#888888]/70 text-[#075664] transition-colors hover:border-[#075664] cursor-pointer"
            >
              <Plus size={13} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>

      {/* Total Box */}
      <div className="mt-5 flex items-center justify-between rounded-[14px] bg-[#F6F7F3] px-4 py-3.5">
        <span className="text-[15px] font-medium text-[#075664]">
          {t("totalLabel")}
        </span>
        <strong className="font-heading text-[24px] font-bold text-[#075664]">
          {trip.adultPrice === 0
            ? t("contactUs")
            : formatPrice(totalAmount, trip.currencyName)}
        </strong>
      </div>

      {/* Proceed to Checkout CTA */}
      <button
        type="button"
        onClick={handleProceedToCheckout}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#F2B632] py-3.5 text-[15px] font-bold text-[#075664] transition-colors hover:bg-[#e5a825] cursor-pointer"
      >
        <span>{t("proceedToCheckout")}</span>
        <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
      </button>
    </div>
  );
}
