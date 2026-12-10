"use client";

import { useSyncExternalStore } from "react";
import { ArrowRight, ChevronRight, Compass, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { useCartStore } from "@/src/store/use-cart-store";
import { CartItemCard } from "@/src/features/cart/components/cart-item-card";
import { CartSummary } from "@/src/features/cart/components/cart-summary";

const subscribeToCartHydration = (onStoreChange: () => void) =>
  useCartStore.persist.onFinishHydration(onStoreChange);

const getCartHydrationSnapshot = () => useCartStore.persist.hasHydrated();

const getServerCartHydrationSnapshot = () => false;

export function CartPage() {
  const { items, removeItem } = useCartStore();
  const isCartHydrated = useSyncExternalStore(
    subscribeToCartHydration,
    getCartHydrationSnapshot,
    getServerCartHydrationSnapshot,
  );
  const t = useTranslations("CartPage");

  if (!isCartHydrated) {
    return (
      <div
        className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-[#F6F7F3]"
        role="status"
        aria-label={t("loading.label")}
      >
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#075664] border-t-transparent" />
        <p className="text-xs font-semibold text-[#888888]">
          {t("loading.label")}
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[75vh] flex-col justify-center bg-[#F6F7F3]">
        <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-[24px] border border-[#dfe9e6] bg-white text-[#075664] shadow-xs">
            <ShoppingBag size={44} strokeWidth={1.75} />
          </div>

          <h2 className="font-heading mb-3 text-2xl sm:text-3xl font-bold text-[#075664]">
            {t("empty.title")}
          </h2>
          <p className="mb-8 max-w-md text-sm sm:text-base leading-relaxed text-[#888888]">
            {t("empty.description")}
          </p>

          <Link
            href="/trips"
            className="inline-flex items-center gap-2 rounded-full bg-[#F2B632] px-8 py-3.5 font-bold text-[#075664] transition-colors hover:bg-[#e5a825]"
          >
            <Compass size={18} />
            <span>{t("empty.button")}</span>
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
        className="mx-auto w-full max-w-[1392px] px-5 pt-7 pb-4 sm:px-8 lg:px-12"
        aria-label={t("breadcrumb.ariaLabel")}
      >
        <div className="flex items-center justify-center gap-1.5 text-[13px] sm:text-[14px]">
          <Link
            href="/"
            className="text-[#000000] transition-colors hover:text-[#075664]"
          >
            {t("breadcrumb.home")}
          </Link>
          <ChevronRight
            size={14}
            strokeWidth={2}
            className="text-[#000000]"
            aria-hidden="true"
          />
          <span className="font-semibold text-[#075664]">
            {t("breadcrumb.cart", { count: items.length })}
          </span>
        </div>
      </nav>

      {/* Main Cart Content */}
      <main className="mx-auto w-full max-w-[1392px] px-5 pt-2 sm:px-8 lg:px-12">
        {/* Title Header */}
        <div className="mb-7">
          <h1 className="font-heading text-[28px] sm:text-[34px] font-bold text-[#075664]">
            {t("header.title")}
          </h1>
          <p className="mt-1 text-[14px] sm:text-[15px] text-[#000000]">
            {t("header.description")}
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_390px] lg:items-start">
          {/* Left Column: Cart Items */}
          <div className="flex flex-col gap-5">
            {items.map((item) => (
              <CartItemCard key={item.id} item={item} onRemove={removeItem} />
            ))}
          </div>

          {/* Right Column: Sticky Booking Summary */}
          <aside className="lg:sticky lg:top-24">
            <CartSummary />
          </aside>
        </div>

        {/* Centered Proceed to Checkout Button */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/checkout"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F2B632] px-10 py-3.5 text-[15px] font-bold text-[#075664] transition-colors hover:bg-[#e5a825]"
          >
            <span>{t("summary.checkout")}</span>
            <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
      </main>
    </div>
  );
}
