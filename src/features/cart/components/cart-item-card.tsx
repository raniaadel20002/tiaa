"use client";

import { CalendarDays, MapPin, Trash2, Users } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { AppImage } from "@/src/shared/components/app-image";
import { Link } from "@/src/i18n/navigation";
import type { CartItem } from "@/src/store/use-cart-store";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { generateTripSlug } from "@/src/features/tours/utils/slugify";
import type { AppLocale } from "@/src/i18n/locales";

interface CartItemCardProps {
  item: CartItem;
  onRemove: (id: string) => void;
}

const dateLocaleByLocale: Record<AppLocale, string> = {
  en: "en-GB",
  fr: "fr-FR",
  de: "de-DE",
};

export function CartItemCard({ item, onRemove }: CartItemCardProps) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CartPage.item");
  const primaryImage =
    item.trip.images.find((img) => img.isPrimary) ?? item.trip.images[0];

  const [year, month, day] = item.date.split("-").map(Number);
  const localDate = new Date(year, month - 1, day);
  const formattedDate = localDate.toLocaleDateString(
    dateLocaleByLocale[locale] || "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  const adultSubtotal = item.adultCount * item.trip.adultPrice;
  const childSubtotal = item.childCount * item.trip.childPrice;
  const total = adultSubtotal + childSubtotal;

  const tripUrl = `/trips/${generateTripSlug(item.trip.id, item.trip.name)}`;
  const destinationName =
    item.trip.destinationInfo?.name ||
    item.trip.destination ||
    t("defaultDestination");

  return (
    <div className="flex flex-col gap-5 rounded-[24px] bg-white p-4 sm:flex-row sm:items-start sm:p-5 shadow-[0_6px_24px_rgba(7,86,100,0.06)]">
      {/* Thumbnail Image */}
      <Link
        href={tripUrl}
        className="group relative h-[180px] w-full shrink-0 overflow-hidden rounded-[18px] bg-[#dfe9e6] sm:h-[148px] sm:w-[195px]"
      >
        <AppImage
          src={primaryImage?.imageUrl}
          alt={item.trip.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, 195px"
        />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={tripUrl}
            className="font-heading text-[18px] sm:text-[20px] font-bold leading-snug text-[#075664] transition-colors hover:text-[#087D89] line-clamp-2"
          >
            {item.trip.name}
          </Link>

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label={t("removeAria", { name: item.trip.name })}
            className="flex h-8 w-12 shrink-0 items-center justify-center rounded-full border border-[#075664]/45 text-[#075664] transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
          >
            <Trash2 size={15} strokeWidth={1.8} />
          </button>
        </div>

        {/* Category Pill */}
        {item.trip.tripTypeName && (
          <span className="mt-2 inline-flex w-fit items-center rounded-full bg-[#8ED5D6]/65 px-3 py-0.5 text-[12px] font-semibold text-[#075664]">
            {item.trip.tripTypeName.trim()}
          </span>
        )}

        {/* Metadata Row */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] sm:text-[13px] text-[#075664]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-[#087D89]" />
            <span>{destinationName}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={14} className="text-[#087D89]" />
            <span>{formattedDate}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Users size={14} className="text-[#087D89]" />
            <span>
              {t("adultCount", { count: item.adultCount })}
              {item.childCount > 0
                ? `, ${t("childCount", { count: item.childCount })}`
                : ""}
            </span>
          </span>
        </div>

        {/* Unit Price + Subtotal */}
        <div className="mt-3 flex flex-col">
          <span className="text-[12px] text-[#888888]">
            {item.trip.adultPrice === 0
              ? t("customPricing")
              : `${formatPrice(item.trip.adultPrice, item.trip.currencyName)} ${t("perPerson")}`}
          </span>

          <strong className="font-heading mt-0.5 text-[24px] font-bold leading-tight text-[#075664]">
            {(item.trip.adultPrice === 0 && item.adultCount > 0) ||
            (item.trip.childPrice === 0 && item.childCount > 0)
              ? total > 0
                ? t("priceWithCustom", {
                    price: formatPrice(total, item.trip.currencyName),
                    custom: t("custom"),
                  })
                : t("contactUs")
              : formatPrice(total, item.trip.currencyName)}
          </strong>
        </div>
      </div>
    </div>
  );
}
