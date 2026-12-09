import { Minus, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { formatPrice } from "@/src/features/tours/utils/format-price";

interface QuantitySelectorProps {
  label: string;
  sublabel?: string;
  unitPrice: number;
  currency: string;
  count: number;
  min?: number;
  max?: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export function QuantitySelector({
  label,
  sublabel,
  unitPrice,
  currency,
  count,
  min = 0,
  max = 50,
  onIncrement,
  onDecrement,
}: QuantitySelectorProps) {
  const t = useTranslations("TripsPage.bookingModal");
  const subtotal = count * unitPrice;

  return (
    <div className="flex items-center justify-between rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] px-5 py-4">
      {/* Label */}
      <div className="flex flex-col">
        <span className="text-sm font-bold text-[var(--color-deep-ocean)]">{label}</span>
        {sublabel && (
          <span className="text-xs text-[var(--color-muted)]">{sublabel}</span>
        )}
      </div>

      {/* Price + Controls */}
      <div className="flex items-center gap-3 sm:gap-4">
        <span className="min-w-[64px] text-right text-sm font-bold text-emerald-600">
          {unitPrice === 0
            ? t("contactUs")
            : formatPrice(subtotal, currency)}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onDecrement}
            disabled={count <= min}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#dfe9e6] bg-white text-[var(--color-deep-ocean)] shadow-xs transition-all hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 sm:h-9 sm:w-9"
            aria-label={t("quantity.decrease")}
          >
            <Minus size={15} strokeWidth={2.5} />
          </button>

          <span className="w-6 text-center text-base font-extrabold text-[var(--color-deep-ocean)]">
            {count}
          </span>

          <button
            type="button"
            onClick={onIncrement}
            disabled={count >= max}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--color-ocean)] text-white shadow-xs transition-all hover:bg-[var(--color-ocean-hover)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
            aria-label={t("quantity.increase")}
          >
            <Plus size={15} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
