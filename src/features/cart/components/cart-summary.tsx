"use client";

import { CalendarDays, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { AppImage } from "@/src/shared/components/app-image";
import { useCartStore } from "@/src/store/use-cart-store";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import type { AppLocale } from "@/src/i18n/locales";

const dateLocaleByLocale: Record<AppLocale, string> = {
  en: "en-GB",
  fr: "fr-FR",
  de: "de-DE",
};

export function CartSummary() {
  const { items, removeItem, getCartTotal } = useCartStore();
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CartPage.summary");
  const total = getCartTotal();

  if (items.length === 0) {
    return (
      <div className="rounded-[24px] bg-white p-6 shadow-[0_8px_28px_rgba(7,86,100,0.06)]">
        <h2 className="font-heading text-[20px] font-bold text-[#075664]">
          {t("title")}
        </h2>
        <p className="mt-2 text-sm text-[#888888]">{t("empty")}</p>
      </div>
    );
  }

  const currencyName = items[0]?.trip.currencyName || "EUR";

  return (
    <div className="rounded-[24px] bg-white p-6 shadow-[0_8px_28px_rgba(7,86,100,0.06)]">
      <h2 className="font-heading text-[20px] sm:text-[22px] font-bold text-[#075664]">
        {t("title")}
      </h2>

      {/* Mini Tour Rows */}
      <div className="mt-4 flex flex-col gap-2.5">
        {items.map((item) => {
          const primaryImage =
            item.trip.images.find((img) => img.isPrimary) ?? item.trip.images[0];

          const [year, month, day] = item.date.split("-").map(Number);
          const localDate = new Date(year, month - 1, day);
          const formattedDate = localDate.toLocaleDateString(
            dateLocaleByLocale[locale] || "en-GB",
          );

          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-[14px] bg-[#F6F7F3] p-2.5"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-[10px] bg-[#dfe9e6]">
                  <AppImage
                    src={primaryImage?.imageUrl}
                    alt={item.trip.name}
                    fill
                    className="object-cover"
                    sizes="44px"
                  />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-bold text-[#075664]">
                    {item.trip.name}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[11px] text-[#888888]">
                    <CalendarDays size={11} className="text-[#087D89]" />
                    <span>{formattedDate}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={t("removeAria", { name: item.trip.name })}
                className="shrink-0 p-1 text-[#075664] transition-colors hover:text-rose-600 cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Package Breakdown */}
      <div className="mt-5 border-t border-[#dfe9e6] pt-4 text-[13px]">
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
                      ? t("custom")
                      : formatPrice(item.trip.adultPrice, item.trip.currencyName)}
                  </span>
                  <span className="font-bold text-[#075664]">
                    {item.trip.adultPrice === 0
                      ? t("custom")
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

      {/* Total Box */}
      <div className="mt-5 flex items-center justify-between rounded-[14px] bg-[#F6F7F3] px-4 py-3.5">
        <span className="text-[15px] font-medium text-[#075664]">
          {t("total")}
        </span>
        <strong className="font-heading text-[24px] font-bold text-[#075664]">
          {items.some(
            (item) =>
              (item.trip.adultPrice === 0 && item.adultCount > 0) ||
              (item.trip.childPrice === 0 && item.childCount > 0),
          )
            ? total > 0
              ? t("priceWithCustom", {
                  price: formatPrice(total, currencyName),
                  custom: t("custom"),
                })
              : t("contactUs")
            : formatPrice(total, currencyName)}
        </strong>
      </div>
    </div>
  );
}
