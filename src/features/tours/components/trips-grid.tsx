"use client";

import type { Trip } from "@/src/features/tours/types/trip";
import { TourCard } from "@/src/features/tours/components/tour-card";
import {
  AnimatePresence,
  motion,
  type Variants,
  useReducedMotion,
} from "framer-motion";
import { useTranslations } from "next-intl";
import { Compass, RotateCcw } from "lucide-react";

interface TripsGridProps {
  trips: Trip[];
  isLoading: boolean;
  error: Error | null;
  onResetFilters?: () => void;
}

export function TripsGrid({ trips, isLoading, error, onResetFilters }: TripsGridProps) {
  const t = useTranslations("TripsPage.grid");
  const shouldReduceMotion = useReducedMotion();
  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.985, y: 12 },
    show: (index: number) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.42,
        delay: shouldReduceMotion ? 0 : Math.min(index, 4) * 0.045,
        ease: "easeOut",
      },
    }),
  };
  
  if (error) {
    return (
      <div className="flex w-full items-center justify-center rounded-3xl border border-red-100 bg-white p-12 text-center shadow-xs">
        <p className="text-base font-bold text-red-600">{t("error")}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-[420px] w-full animate-pulse rounded-[24px] border border-[#dfe9e6] bg-white"
          />
        ))}
      </div>
    );
  }

  if (trips.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center rounded-3xl border border-gray-200/80 bg-white p-12 sm:p-16 text-center shadow-xs">
        <div className="flex size-14 items-center justify-center rounded-full bg-[#eaf4ef] text-[#075c61] mb-4">
          <Compass size={28} strokeWidth={1.8} />
        </div>
        <p className="text-lg font-extrabold text-[#1E232A]">{t("noTripsTitle")}</p>
        <p className="mt-1.5 text-sm text-slate-500 max-w-sm">
          {t("noTripsDescription")}
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#075c61] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#064a4e] hover:shadow-md active:scale-95 cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>{t("resetFilters")}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      <AnimatePresence mode="popLayout">
        {trips.map((trip, index) => (
          <motion.div
            key={trip.id}
            custom={index}
            layout={!shouldReduceMotion}
            variants={cardVariants}
            initial={shouldReduceMotion ? "show" : "hidden"}
            whileInView="show"
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.985 }}
            transition={{
              layout: {
                type: "spring",
                stiffness: 160,
                damping: 24,
              },
            }}
            viewport={{ once: true, margin: "-40px" }}
          >
            <TourCard trip={trip} variant="trips" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
