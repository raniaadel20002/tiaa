"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import type { Review } from "@/src/features/tours/api/get-reviews";
import { AddReviewForm } from "./add-review-form";

interface TripReviewsProps {
  tripId: number;
  reviews: Review[];
}

export function TripReviews({ tripId, reviews }: TripReviewsProps) {
  const locale = useLocale();
  const t = useTranslations("TripsPage.single.reviews");
  const [activeIndex, setActiveIndex] = useState(0);

  const total = reviews.length;
  const averageScore = total
    ? reviews.reduce((acc, r) => acc + r.rate, 0) / total
    : 0;

  const scoreCounts = [5, 4, 3, 2, 1].map(
    (star) => reviews.filter((r) => r.rate === star).length,
  );

  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeReview = total > 0 ? reviews[safeIndex] : null;

  return (
    <section className="mt-10 flex flex-col gap-6">
      <h2 className="font-heading text-[28px] sm:text-[32px] font-bold text-[#075664]">
        {t("title")}
      </h2>

      {/* Top Row: Rating Breakdown Card + Featured Review Carousel Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr]">
        {/* Left Scorecard */}
        <div className="rounded-[24px] border border-[#087D89]/40 bg-white p-6">
          <div className="flex items-start gap-4">
            <span className="font-heading text-[44px] font-bold leading-none text-[#075664]">
              {total > 0 ? averageScore.toFixed(1) : "5.0"}
            </span>
            <div className="flex flex-col pt-1">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.round(total > 0 ? averageScore : 5)
                        ? "fill-[#F2B632] text-[#F2B632]"
                        : "fill-[#8ED5D6]/40 text-[#8ED5D6]/40"
                    }
                  />
                ))}
              </div>
              <span className="mt-1.5 text-[12px] text-[#888888]">
                {t("basedOn", { count: total })}
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5">
            {[5, 4, 3, 2, 1].map((star, index) => {
              const count = scoreCounts[index];
              const percentage = total ? (count / total) * 100 : 0;

              return (
                <div key={star} className="flex items-center gap-3 text-[12px]">
                  <span className="w-3 shrink-0 font-bold text-[#075664]">
                    {star}
                  </span>
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#8ED5D6]/50">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-[#F2B632] transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Review Quote Card */}
        <div className="flex flex-col justify-between rounded-[24px] bg-white p-6 sm:p-8">
          {activeReview ? (
            <>
              <p className="text-[17px] sm:text-[20px] font-medium leading-[1.45] text-[#075664]">
                {activeReview.comment}
              </p>

              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 shrink-0 place-items-center rounded-full bg-[#075664] text-[14px] font-bold text-white">
                    {(activeReview.firstName?.[0] || "U").toUpperCase()}
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-[#075664]">
                      {activeReview.firstName} {activeReview.lastName}
                    </div>
                    <div className="text-[12px] text-[#888888]">
                      {new Date(activeReview.createdAt).toLocaleDateString(
                        locale,
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </div>
                  </div>
                </div>

                {total > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev - 1 + total) % total)
                      }
                      aria-label={t("previousReview")}
                      className="grid size-9 place-items-center rounded-full border border-[#dfe9e6] bg-white text-[#888888] transition-colors hover:border-[#075664] hover:text-[#075664] cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % total)
                      }
                      aria-label={t("nextReview")}
                      className="grid size-9 place-items-center rounded-full bg-[#075664] text-white transition-colors hover:bg-[#087D89] cursor-pointer"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <p className="font-heading text-base font-bold text-[#075664]">
                {t("emptyTitle")}
              </p>
              <p className="mt-1 text-sm text-[#888888]">
                {t("emptyDescription")}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add Review Card */}
      <AddReviewForm tripId={tripId} />
    </section>
  );
}
