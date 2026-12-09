"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Compass, Trash2, ArrowRight } from "lucide-react";

import { useSavedTripsStore } from "@/src/store/use-saved-trips-store";
import { TourCard } from "@/src/features/tours/components/tour-card";
import type { AppLocale } from "@/src/i18n/locales";

const subscribeToSavedTripsHydration = (onStoreChange: () => void) =>
  useSavedTripsStore.persist.onFinishHydration(onStoreChange);

const getSavedTripsHydrationSnapshot = () =>
  useSavedTripsStore.persist.hasHydrated();

const getServerSavedTripsHydrationSnapshot = () => false;

function SavedTripsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col h-[420px] rounded-[24px] bg-white border border-gray-100 p-5 shadow-xs animate-pulse"
        >
          <div className="h-[230px] w-full rounded-2xl bg-gray-200" />
          <div className="mt-5 h-5 w-3/4 rounded-md bg-gray-200" />
          <div className="mt-3 h-4 w-1/2 rounded-md bg-gray-200" />
          <div className="mt-auto h-10 w-full rounded-full bg-gray-100" />
        </div>
      ))}
    </div>
  );
}

export function SavedTripsPage() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("SavedTripsPage");
  const { savedTrips, clearSavedTrips } = useSavedTripsStore();

  const isHydrated = useSyncExternalStore(
    subscribeToSavedTripsHydration,
    getSavedTripsHydrationSnapshot,
    getServerSavedTripsHydrationSnapshot
  );

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const ready = isHydrated && mounted;

  return (
    <div className="min-h-screen bg-[#fdfcf9]">
      {/* ─── Hero Header Section ─── */}
      <section
        className="relative bg-[#f6f2e9] pt-8 pb-10 sm:pt-10 sm:pb-14 border-b border-[#dfe9e6] overflow-hidden"
      >
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center justify-center text-xs sm:text-sm font-medium text-[#607476]"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#075c61]"
            >
              {t("breadcrumb.home")}
            </Link>
            <span className="mx-2 text-[#607476]/50">/</span>
            <span className="font-semibold text-[#075c61]">
              {t("breadcrumb.savedTrips")}
            </span>
          </nav>

          <div className="mx-auto max-w-[780px] text-center">
            {/* Eyebrow Tag */}
            <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#075c61] mb-2.5">
              {t("hero.eyebrow")}
            </p>

            {/* Headline */}
            <h1 className="relative inline-block font-heading text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#123739] leading-tight">
              <span className="relative inline-block">
                {t("hero.title")}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="absolute top-0 sm:top-0.5 -right-6 sm:-right-8 w-5 sm:w-6 h-5 sm:h-6 text-[#efa153] stroke-current pointer-events-none"
                  fill="none"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                >
                  <line x1="3" y1="12" x2="9" y2="2" />
                  <line x1="6" y1="16" x2="18" y2="10" />
                  <line x1="7" y1="21" x2="19" y2="20" />
                </svg>
              </span>
            </h1>

            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#607476] max-w-[620px] mx-auto">
              {t("hero.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* ─── Main Content Section ─── */}
      <main className="mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {!ready ? (
          <SavedTripsSkeleton />
        ) : savedTrips.length === 0 ? (
          /* Empty Wishlist State */
          <div className="mx-auto max-w-xl text-center rounded-[22px] border border-[#dfe9e6] bg-white p-8 sm:p-14 shadow-[0_6px_24px_rgba(18,55,57,0.04)]">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f0f6f3] text-[#075c61] border border-[#dfe9e6]">
              <Heart size={32} className="stroke-[2.2]" />
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#123739]">
              {t("empty.title")}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#607476]">
              {t("empty.description")}
            </p>
            <div className="mt-8">
              <Link
                href="/trips"
                className="inline-flex items-center gap-2 rounded-full bg-[#075c61] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#075c61]/20 transition-all hover:bg-[#08484d] hover:shadow-lg active:scale-95"
              >
                <Compass size={17} />
                <span>{t("empty.button")}</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ) : (
          /* Populated State with Action Bar & Cards Grid */
          <div>
            {/* Toolbar */}
            <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#dfe9e6] pb-5">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-500">
                  <Heart size={16} className="fill-red-500" />
                </div>
                <span className="font-heading text-base sm:text-lg font-bold text-[#123739]">
                  {t("actions.savedCount", { count: savedTrips.length })}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/trips"
                  className="rounded-full border border-[#dfe9e6] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#123739] shadow-2xs hover:border-[#075c61] hover:text-[#075c61] transition-colors"
                >
                  {t("actions.exploreMore")}
                </Link>

                <button
                  type="button"
                  onClick={clearSavedTrips}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-red-600 shadow-2xs hover:bg-red-50 hover:border-red-300 transition-colors cursor-pointer"
                >
                  <Trash2 size={14} />
                  <span>{t("actions.clearAll")}</span>
                </button>
              </div>
            </div>

            {/* Saved Trips Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <AnimatePresence>
                {savedTrips.map((trip) => (
                  <motion.div
                    key={trip.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.3 }}
                  >
                    <TourCard trip={trip} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

