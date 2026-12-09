"use client";

import { useState, useEffect } from "react";
import { AppImage } from "@/src/shared/components/app-image";
import { useRouter } from "@/src/i18n/navigation";
import { useTranslations } from "next-intl";
import { X, Calendar, Users, ShoppingCart, ArrowRight, Check, MapPin } from "lucide-react";
import type { Trip } from "@/src/features/tours/types/trip";
import { useCartStore } from "@/src/store/use-cart-store";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { AvailabilityDatePicker } from "./availability-date-picker";
import { QuantitySelector } from "./quantity-selector";
import { BookingSummary } from "./booking-summary";

interface AvailabilityModalProps {
  trip: Trip;
  isOpen: boolean;
  onClose: () => void;
}

export function AvailabilityModal({
  trip,
  isOpen,
  onClose,
}: AvailabilityModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [adultCount, setAdultCount] = useState(1);
  const [childCount, setChildCount] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const router = useRouter();
  const t = useTranslations("TripsPage.bookingModal");
  const addItem = useCartStore((state) => state.addItem);

  const primaryImage =
    trip.images.find((img) => img.isPrimary) ?? trip.images[0];

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedDate(null);
      setAdultCount(1);
      setChildCount(0);
      setIsAdded(false);
    }
  }, [isOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleAddToCart = () => {
    if (!selectedDate) return;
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

    setIsAdded(true);
    setTimeout(() => {
      onClose();
    }, 900);
  };

  const handleProceedToCheckout = () => {
    if (!selectedDate) return;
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

    onClose();
    router.push("/checkout");
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-sm sm:items-center sm:p-4 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Modal Card */}
      <div className="relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[32px] border border-[#dfe9e6] bg-white shadow-2xl sm:max-h-[88vh] sm:max-w-[940px] sm:rounded-[32px]">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-[#dfe9e6] bg-white px-6 py-4.5">
          <div className="flex items-center gap-3.5 min-w-0 pr-4">
            <div className="relative hidden h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#dfe9e6] bg-[#f7fbfd] sm:block">
              <AppImage
                src={primaryImage?.imageUrl}
                alt={trip.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <h2 className="truncate text-base font-extrabold text-[var(--color-deep-ocean)] sm:text-lg">
                {trip.name}
              </h2>
              <div className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
                <span className="flex items-center gap-1 font-medium text-[var(--color-ocean)]">
                  <MapPin size={12} />
                  <span>{trip.destinationInfo?.name || "Hurghada"}</span>
                </span>
                <span>•</span>
                <span className="font-semibold text-emerald-700">
                  {trip.adultPrice > 0
                    ? t("fromPerPerson", {
                        price: formatPrice(trip.adultPrice, trip.currencyName),
                      })
                    : t("contactUs")}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f0f6f3] text-[var(--color-muted)] transition-colors hover:bg-[#dfe9e6] hover:text-[var(--color-deep-ocean)]"
            aria-label={t("close")}
          >
            <X size={18} />
          </button>
        </div>

        {/* Inner Content Grid */}
        <div className="flex flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
          
          {/* Left Column: Step 1 (Date) & Step 2 (Travelers) */}
          <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-5 sm:p-7 lg:pr-6">
            
            {/* Step 1: Calendar */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-ocean)] text-xs font-bold text-white shadow-xs">
                  1
                </span>
                <h3 className="text-sm font-bold text-[var(--color-deep-ocean)] sm:text-base">
                  {t("selectDepartureDate")}
                </h3>
              </div>

              <div className="rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] p-4 sm:p-5">
                <AvailabilityDatePicker
                  availableDays={trip.availableDays}
                  selectedDate={selectedDate}
                  onDateSelect={(date) => setSelectedDate(date)}
                />
              </div>
            </div>

            {/* Step 2: Quantity Selector */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-ocean)] text-xs font-bold text-white shadow-xs">
                    2
                  </span>
                  <h3 className="text-sm font-bold text-[var(--color-deep-ocean)] sm:text-base">
                    {t("selectTravelers")}
                  </h3>
                </div>
                <span className="text-xs text-[var(--color-muted)]">
                  {t("maxGuests", { count: 50 })}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <QuantitySelector
                  label={t("adults")}
                  sublabel={t("adultAge")}
                  unitPrice={trip.adultPrice}
                  currency={trip.currencyName}
                  count={adultCount}
                  min={1}
                  max={50}
                  onIncrement={() => setAdultCount((prev) => Math.min(50, prev + 1))}
                  onDecrement={() => setAdultCount((prev) => Math.max(1, prev - 1))}
                />

                {trip.childPrice > 0 && (
                  <QuantitySelector
                    label={t("children")}
                    sublabel={t("childAge")}
                    unitPrice={trip.childPrice}
                    currency={trip.currencyName}
                    count={childCount}
                    min={0}
                    max={50}
                    onIncrement={() => setChildCount((prev) => Math.min(50, prev + 1))}
                    onDecrement={() => setChildCount((prev) => Math.max(0, prev - 1))}
                  />
                )}
              </div>
            </div>

            {/* Mobile Summary & Action Bar */}
            <div className="flex flex-col gap-4 pt-2 lg:hidden">
              <BookingSummary
                trip={trip}
                selectedDate={selectedDate}
                adultCount={adultCount}
                childCount={childCount}
              />

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  disabled={!selectedDate}
                  onClick={handleProceedToCheckout}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[var(--color-ocean)] py-3.5 text-center text-sm font-bold text-white shadow-md shadow-[#075c61]/20 transition-all hover:bg-[var(--color-ocean-hover)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>{t("proceedToCheckout")}</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  disabled={!selectedDate || isAdded}
                  onClick={handleAddToCart}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[var(--color-deep-ocean)] bg-white py-3 text-center text-sm font-bold text-[var(--color-deep-ocean)] transition-all hover:bg-[#f0f6f3] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isAdded ? (
                    <>
                      <Check size={16} className="text-emerald-600" />
                      <span className="text-emerald-600">{t("addedToCart")}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={16} />
                      <span>{t("addToCart")}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Desktop Summary Sidebar */}
          <div className="hidden w-full max-w-[340px] shrink-0 flex-col justify-between gap-5 overflow-y-auto border-l border-[#dfe9e6] bg-white p-6 sm:p-7 lg:flex">
            <BookingSummary
              trip={trip}
              selectedDate={selectedDate}
              adultCount={adultCount}
              childCount={childCount}
            />

            <div className="flex flex-col gap-3 mt-auto">
              <button
                type="button"
                disabled={!selectedDate}
                onClick={handleProceedToCheckout}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[var(--color-ocean)] py-3.5 text-center text-sm font-bold text-white shadow-md shadow-[#075c61]/20 transition-all hover:bg-[var(--color-ocean-hover)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>{t("proceedToCheckout")}</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                disabled={!selectedDate || isAdded}
                onClick={handleAddToCart}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[var(--color-deep-ocean)] bg-white py-3 text-center text-sm font-bold text-[var(--color-deep-ocean)] transition-all hover:bg-[#f0f6f3] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isAdded ? (
                  <>
                    <Check size={16} className="text-emerald-600" />
                    <span className="text-emerald-600">{t("addedToCart")}</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    <span>{t("addToCart")}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
