"use client";

import { useEffect, useState, type FormEvent } from "react";
import { MessageSquarePlus, Send, Star, X } from "lucide-react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";

import {
  usePublicReviewsQuery,
  useSubmitReviewMutation,
} from "@/src/features/reviews/hooks";

export function HomeReviewsSection() {
  const t = useTranslations("Reviews");
  const { data: reviewsResponse, isLoading } = usePublicReviewsQuery({
    pageNumber: 1,
    pageSize: 50,
  });
  const submitReview = useSubmitReviewMutation();

  const reviews = reviewsResponse?.data ?? [];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [errorText, setErrorText] = useState<string | null>(null);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen]);

  function handleCancel() {
    if (submitReview.isPending) return;
    setErrorText(null);
    setIsModalOpen(false);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorText(null);

    if (rating < 1) {
      setErrorText("Please select a star rating.");
      return;
    }

    submitReview.mutate(
      {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        comment: comment.trim(),
        rate: rating,
      },
      {
        onSuccess: () => {
          setFirstName("");
          setLastName("");
          setEmail("");
          setComment("");
          setRating(5);
          setIsModalOpen(false);
          toast.success(
            "Thank you! Your review has been submitted successfully.",
          );
        },
        onError: (err) => {
          setErrorText(
            err instanceof Error
              ? err.message
              : "Could not submit your review. Please try again.",
          );
        },
      },
    );
  }

  return (
    <section
      id="reviews"
      className="bg-white py-[64px] sm:py-[76px] lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12">
        {/* Heading Row */}
        <div className="mb-[28px] lg:mb-[42px] flex flex-col items-start justify-between gap-[15px] lg:flex-row lg:items-end lg:gap-[30px]">
          <div>
            <div className="mb-[15px] flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#075c61]">
              <span className="h-0.5 w-[17px] rounded-lg bg-[#efa153]" />
              <span>Guest experiences</span>
            </div>

            <h2 className="font-heading text-[clamp(32px,3.7vw,54px)] font-extrabold leading-[1.16] tracking-[-0.06em] text-[#123739]">
              {t("title")}
            </h2>

            <p className="mt-[15px] max-w-[580px] text-[17px] leading-[1.6] text-[#607476]">
              Read verified feedback from guests who explored Hurghada and Egypt
              with Zabargad, or share your own experience.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setErrorText(null);
              setIsModalOpen(true);
            }}
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-full bg-[#075c61] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#08484d] hover:-translate-y-px cursor-pointer"
          >
            <MessageSquarePlus size={17} />
            <span>Leave a review</span>
          </button>
        </div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-[244px] animate-pulse rounded-[22px] border border-[#dfe9e6] bg-[#f7faf9]"
              />
            ))}
          </div>
        )}

        {/* All Project Reviews Grid */}
        {!isLoading && reviews.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => {
              const fullName =
                `${review.firstName || ""} ${review.lastName || ""}`.trim() ||
                "Verified Guest";
              const formattedDate = review.createdAt
                ? new Date(review.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : null;

              return (
                <article
                  key={review.id}
                  className="flex min-h-[244px] flex-col rounded-[22px] border border-[#dfe9e6] bg-white p-7 sm:p-8 transition-shadow hover:shadow-[0_12px_30px_rgba(6,62,66,0.06)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[42px] leading-none text-[#b4d3ce] font-serif">
                      “
                    </span>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rate} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          size={15}
                          className={
                            idx < review.rate
                              ? "fill-[#efa153] text-[#efa153]"
                              : "text-[#dfe9e6]"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="font-heading mt-3 text-[18px] font-extrabold leading-snug text-[#123739]">
                    {fullName}
                  </h3>

                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#607476]">
                    {review.comment}
                  </p>

                  {formattedDate && (
                    <div className="mt-6 border-t border-[#edf0ef] pt-4 text-xs font-semibold text-[#075c61]">
                      {formattedDate}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Empty Reviews State */}
        {!isLoading && reviews.length === 0 && (
          <div className="rounded-[22px] border border-[#dfe9e6] bg-[#fdfcf9] p-10 text-center">
            <p className="text-base font-semibold text-[#123739]">
              No reviews yet — be the first to share your experience!
            </p>
          </div>
        )}
      </div>

      {/* Review Popup Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Leave a review"
          onClick={handleCancel}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03292d]/80 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[540px] overflow-auto rounded-[22px] bg-white p-6 sm:p-8 text-[#123739] shadow-[0_20px_80px_rgba(0,0,0,0.33)]"
          >
            <button
              type="button"
              aria-label="Close dialog"
              onClick={handleCancel}
              disabled={submitReview.isPending}
              className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-[#dfe9e6] bg-white text-[#123739] transition hover:bg-[#f0f6f3] disabled:opacity-50 cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="mb-6 pr-10">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#075c61]">
                <span className="h-0.5 w-4 rounded-full bg-[#efa153]" />
                <span>Share your feedback</span>
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-[#123739]">
                Leave a review
              </h3>
              <p className="mt-1 text-sm text-[#607476]">
                Tell future travellers about your experience with Zabargad.
              </p>
            </div>

            {errorText && (
              <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {errorText}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="sm:col-span-2">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#607476]">
                  Rating
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= (hoverRating || rating);
                    return (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} stars`}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 transition-transform hover:scale-110 cursor-pointer"
                      >
                        <Star
                          size={24}
                          className={
                            active
                              ? "fill-[#efa153] text-[#efa153]"
                              : "text-[#cbd7d4]"
                          }
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-firstName"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#607476]"
                >
                  First name
                </label>
                <input
                  id="review-firstName"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="John"
                  className="h-11 w-full rounded-xl border border-[#dfe9e6] bg-[#fdfcf9] px-3.5 text-sm text-[#123739] focus:border-[#075c61] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="review-lastName"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#607476]"
                >
                  Last name
                </label>
                <input
                  id="review-lastName"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Doe"
                  className="h-11 w-full rounded-xl border border-[#dfe9e6] bg-[#fdfcf9] px-3.5 text-sm text-[#123739] focus:border-[#075c61] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="review-email"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#607476]"
                >
                  Email
                </label>
                <input
                  id="review-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-xl border border-[#dfe9e6] bg-[#fdfcf9] px-3.5 text-sm text-[#123739] focus:border-[#075c61] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="review-comment"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#607476]"
                >
                  Your review
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share what you enjoyed most with Zabargad..."
                  className="w-full rounded-xl border border-[#dfe9e6] bg-[#fdfcf9] p-3.5 text-sm text-[#123739] focus:border-[#075c61] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-2 flex items-center justify-end gap-3 sm:col-span-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={submitReview.isPending}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#bccdcb] bg-transparent px-5 py-2.5 text-sm font-bold text-[#075c61] transition-colors hover:bg-[#edf6f4] disabled:opacity-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitReview.isPending}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#075c61] px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#08484d] disabled:opacity-60 cursor-pointer"
                >
                  <Send size={15} />
                  <span>
                    {submitReview.isPending ? "Submitting..." : "Submit review"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
