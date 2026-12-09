"use client";

import { useState } from "react";
import { ArrowRight, ChevronRight, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { CheckoutForm } from "@/src/features/checkout/components/checkout-form";
import { CheckoutSummary } from "@/src/features/checkout/components/checkout-summary";
import { useCartStore } from "@/src/store/use-cart-store";

export default function CheckoutPage() {
  const { items } = useCartStore();
  const t = useTranslations("CheckoutPage.empty");
  const cartT = useTranslations("CartPage.breadcrumb");
  const [discountEuro, setDiscountEuro] = useState(0);

  if (items.length === 0) {
    return (
      <div className="flex min-h-[75vh] flex-col justify-center bg-[#F6F7F3]">
        <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-[24px] border border-[#dfe9e6] bg-white text-[#075664] shadow-xs">
            <ShoppingBag size={44} strokeWidth={1.75} />
          </div>

          <h1 className="font-heading mb-3 text-2xl sm:text-3xl font-bold text-[#075664]">
            {t("title")}
          </h1>
          <p className="mb-8 max-w-md text-sm sm:text-base leading-relaxed text-[#888888]">
            {t("description")}
          </p>

          <Link
            href="/trips"
            className="inline-flex items-center gap-2 rounded-full bg-[#F2B632] px-8 py-3.5 font-bold text-[#075664] transition-colors hover:bg-[#e5a825]"
          >
            <span>{t("cta")}</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7F3] pb-16">
      {/* Centered Breadcrumb */}
      <nav
        className="mx-auto w-full max-w-[1392px] px-5 pt-7 pb-6 sm:px-8 lg:px-12"
        aria-label="Breadcrumb"
      >
        <div className="flex items-center justify-center gap-1.5 text-[13px] sm:text-[14px]">
          <Link
            href="/"
            className="text-[#888888] transition-colors hover:text-[#075664]"
          >
            {cartT("home")}
          </Link>
          <ChevronRight
            size={14}
            strokeWidth={2}
            className="text-[#888888]"
            aria-hidden="true"
          />
          <Link
            href="/cart"
            className="text-[#888888] transition-colors hover:text-[#075664]"
          >
            Cart
          </Link>
          <ChevronRight
            size={14}
            strokeWidth={2}
            className="text-[#888888]"
            aria-hidden="true"
          />
          <span className="font-semibold text-[#075664]">Checkout</span>
        </div>
      </nav>

      {/* Main 2-Column Split */}
      <main className="mx-auto w-full max-w-[1392px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_390px] lg:items-start">
          <div className="min-w-0">
            <CheckoutForm onDiscountChange={setDiscountEuro} />
          </div>

          <aside className="lg:sticky lg:top-24">
            <CheckoutSummary discountEuro={discountEuro} />
          </aside>
        </div>
      </main>
    </div>
  );
}
