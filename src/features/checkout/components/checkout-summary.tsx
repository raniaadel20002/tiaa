"use client";

import { CalendarDays } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { AppImage } from "@/src/shared/components/app-image";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { useCartStore } from "@/src/store/use-cart-store";
import type { AppLocale } from "@/src/i18n/locales";

interface CheckoutSummaryProps {
  discountEuro: number;
}

const dateLocaleByLocale: Record<AppLocale, string> = {
  en: "en-GB",
  fr: "fr-FR",
  de: "de-DE",
};

export function CheckoutSummary({ discountEuro }: CheckoutSummaryProps) {
  const { items, getCartTotal } = useCartStore();
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CheckoutPage.summary");

  if (items.length === 0) {
    return (
      <div className="rounded-[24px] bg-white p-6 shadow-[0_8px_28px_rgba(7,86,100,0.06)]">
        <p className="text-sm text-[#888888]">{t("empty")}</p>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const finalTotal = Math.max(0, subtotal - discountEuro);
  const currencyName = items[0]?.trip.currencyName || "EUR";

  return (
    <div className="rounded-[24px] bg-white p-6 shadow-[0_8px_28px_rgba(7,86,100,0.06)]">
      <h2 className="font-heading text-[22px] font-bold text-[#075664]">
        {t("title")}
      </h2>

      {/* Tour Items */}
      <div className="mt-4 flex flex-col gap-5">
        {items.map((item) => {
          const primaryImage =
            item.trip.images.find((img) => img.isPrimary) ?? item.trip.images[0];

          const [year, month, day] = item.date.split("-").map(Number);
          const localDate = new Date(year, month - 1, day);
          const formattedDate = localDate.toLocaleDateString(
            dateLocaleByLocale[locale] || "en-GB",
          );
          const totalTravellers = item.adultCount + item.childCount;

          return (
            <div
              key={item.id}
              className="border-b border-[#dfe9e6] pb-4 last:border-b-0 last:pb-0"
            >
              <div className="relative h-[135px] w-full overflow-hidden rounded-[14px] bg-[#dfe9e6]">
                <AppImage
                  src={primaryImage?.imageUrl}
                  alt={item.trip.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 360px"
                />
              </div>

              <h3 className="font-heading mt-3 text-[16px] font-bold text-[#075664]">
                {item.trip.name}
              </h3>

              <div className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#888888]">
                <CalendarDays size={13} className="text-[#087D89]" />
                <span>{formattedDate}</span>
              </div>

              <div className="mt-2 flex items-center justify-between text-[13px]">
                <span className="text-[#075664]">No. of Travellers</span>
                <span className="font-bold text-[#075664]">
                  {totalTravellers}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Package Breakdown */}
      <div className="mt-4 border-t border-[#dfe9e6] pt-4 text-[13px]">
        <span className="block text-[12px] font-medium text-[#087D89]">
          {t("package")}
        </span>

        <div className="mt-2.5 flex flex-col gap-2">
          {items.map((item) => (
            <div key={`breakdown-${item.id}`} className="flex flex-col gap-1.5">
              {item.adultCount > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-[#075664]">
                    {t("adult")}: {item.adultCount} ×{" "}
                    {item.trip.adultPrice === 0
                      ? "Custom"
                      : formatPrice(item.trip.adultPrice, item.trip.currencyName)}
                  </span>
                  <span className="font-bold text-[#075664]">
                    {item.trip.adultPrice === 0
                      ? "Custom"
                      : formatPrice(
                          item.adultCount * item.trip.adultPrice,
                          item.trip.currencyName,
                        )}
                  </span>
                </div>
              )}

              {item.childCount > 0 && item.trip.childPrice > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-[#075664]">
                    {t("child")}: {item.childCount} ×{" "}
                    {formatPrice(item.trip.childPrice, item.trip.currencyName)}
                  </span>
                  <span className="font-bold text-[#075664]">
                    {formatPrice(
                      item.childCount * item.trip.childPrice,
                      item.trip.currencyName,
                    )}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Subtotal & Discount */}
      <div className="mt-4 flex flex-col gap-2 border-t border-[#dfe9e6] pt-4 text-[13px]">
        <div className="flex items-center justify-between">
          <span className="text-[#075664]">{t("subtotal")}</span>
          <span className="font-bold text-[#075664]">
            {formatPrice(subtotal, currencyName)}
          </span>
        </div>

        {discountEuro > 0 && (
          <div className="flex items-center justify-between font-semibold text-rose-500">
            <span>{t("discount")}</span>
            <span>-{formatPrice(discountEuro, currencyName)}</span>
          </div>
        )}
      </div>

      {/* Total Box */}
      <div className="mt-4 flex items-center justify-between rounded-[14px] bg-[#F6F7F3] px-4 py-3.5">
        <span className="text-[15px] font-medium text-[#075664]">
          {t("total")}
        </span>
        <strong className="font-heading text-[24px] font-bold text-[#075664]">
          {formatPrice(finalTotal, currencyName)}
        </strong>
      </div>
    </div>
  );
}
