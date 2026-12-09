import { AppImage } from "@/src/shared/components/app-image";
import { CalendarDays, AlertCircle, ShieldCheck, Zap } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Trip } from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";

interface BookingSummaryProps {
  trip: Trip;
  selectedDate: Date | null;
  adultCount: number;
  childCount: number;
}

export function BookingSummary({
  trip,
  selectedDate,
  adultCount,
  childCount,
}: BookingSummaryProps) {
  const locale = useLocale();
  const t = useTranslations("TripsPage.bookingModal.summary");
  const bookingT = useTranslations("TripsPage.bookingModal");
  const primaryImage =
    trip.images.find((img) => img.isPrimary) ?? trip.images[0];

  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString(locale, {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const adultSubtotal = adultCount * trip.adultPrice;
  const childSubtotal = childCount * trip.childPrice;
  const total = adultSubtotal + childSubtotal;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] p-5">
      <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--color-muted)]">
        {t("title")}
      </h3>

      {/* Trip card row */}
      <div className="flex items-start gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#dfe9e6] bg-[#f0f6f3] shadow-xs">
          <AppImage
            src={primaryImage?.imageUrl}
            alt={trip.name}
            fill
            className="object-cover"
            sizes="56px"
          />
        </div>
        <div className="flex flex-col gap-0.5 min-w-0">
          <p className="line-clamp-2 text-sm font-bold leading-snug text-[var(--color-deep-ocean)]">
            {trip.name}
          </p>
          <span className="text-xs font-medium text-[var(--color-muted)]">
            {trip.destinationInfo?.name || "Hurghada"}
          </span>
        </div>
      </div>

      {/* Date banner */}
      {formattedDate ? (
        <div className="flex items-center gap-2 rounded-xl border border-[#dfe9e6] bg-[#f0f6f3] px-3.5 py-2 text-xs font-bold text-[var(--color-ocean)]">
          <CalendarDays size={14} className="shrink-0" />
          <span>{formattedDate}</span>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200/70 px-3 py-2 text-xs font-semibold text-amber-700">
          <AlertCircle size={14} className="shrink-0" />
          <span>{t("selectDate")}</span>
        </div>
      )}

      {/* Package lines */}
      <div className="flex flex-col gap-2 pt-1">
        <div className="flex items-center justify-between text-xs text-[var(--color-muted)] sm:text-sm">
          <span>
            {t("adultLine", {
              count: adultCount,
              price:
                trip.adultPrice === 0
                  ? t("freeCustom")
                  : formatPrice(trip.adultPrice, trip.currencyName),
            })}
          </span>
          <span className="font-bold text-[var(--color-deep-ocean)]">
            {trip.adultPrice === 0
              ? bookingT("contactUs")
              : formatPrice(adultSubtotal, trip.currencyName)}
          </span>
        </div>

        {trip.childPrice > 0 && childCount > 0 && (
          <div className="flex items-center justify-between text-xs text-[var(--color-muted)] sm:text-sm">
            <span>
              {t("childLine", {
                count: childCount,
                price: formatPrice(trip.childPrice, trip.currencyName),
              })}
            </span>
            <span className="font-bold text-[var(--color-deep-ocean)]">
              {formatPrice(childSubtotal, trip.currencyName)}
            </span>
          </div>
        )}
      </div>

      <div className="h-px w-full bg-[#dfe9e6]" />

      {/* Total */}
      <div className="flex items-baseline justify-between">
        <span className="font-bold text-[var(--color-deep-ocean)]">{t("totalDue")}</span>
        <div className="flex flex-col items-end">
          <span className="text-xl font-black text-emerald-600">
            {(trip.adultPrice === 0 && adultCount > 0) || (trip.childPrice === 0 && childCount > 0)
              ? total > 0
                ? t("priceWithContact", {
                    price: formatPrice(total, trip.currencyName),
                  })
                : bookingT("contactUs")
              : formatPrice(total, trip.currencyName)}
          </span>
          <span className="text-[10px] text-[var(--color-muted)]">{t("taxesFees")}</span>
        </div>
      </div>

      {/* Trust badges */}
      <div className="flex flex-col gap-1.5 border-t border-[#dfe9e6] pt-2 text-[11px] text-[var(--color-muted)]">
        <div className="flex items-center gap-1.5">
          <Zap size={12} className="shrink-0 text-[var(--color-brand-orange)]" />
          <span>{t("instantConfirmation")}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={12} className="text-emerald-600 shrink-0" />
          <span>{t("freeCancellation")}</span>
        </div>
      </div>
    </div>
  );
}
