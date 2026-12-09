"use client";

import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Star,
  TrendingUp,
} from "lucide-react";
import { useMemo, useState } from "react";
import { ReviewsProjectTable } from "./components/reviews-project-table";
import { ReviewsProjectFilters } from "./components/reviews-project-filters";
import {
  useReviewsProjectQuery,
  useDeleteReviewProjectMutation,
} from "./hooks";

const pageSizes = [10, 20, 50];

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminReviewsProjectPage() {
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rating, setRating] = useState<number | undefined>(undefined);
  const [search, setSearch] = useState("");

  const reviewsQuery = useReviewsProjectQuery({
    pageNumber,
    pageSize,
    rating,
    search,
  });

  const deleteMutation = useDeleteReviewProjectMutation();

  const reviews = useMemo(
    () => reviewsQuery.data?.data ?? [],
    [reviewsQuery.data],
  );
  const hasNextPage = reviews.length >= pageSize;

  const queryError = useMemo(
    () =>
      reviewsQuery.error
        ? getErrorText(reviewsQuery.error, "Unable to load project reviews.")
        : "",
    [reviewsQuery.error],
  );

  // Calculate stats
  const stats = useMemo(() => {
    if (!reviews.length) {
      return {
        totalReviews: 0,
        averageRating: 0,
        recentCount: 0,
      };
    }

    const totalReviews = reviews.length;
    const averageRating =
      reviews.reduce((sum, review) => sum + review.rate, 0) / totalReviews;

    // Reviews from last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentCount = reviews.filter(
      (review) => new Date(review.createdAt) > sevenDaysAgo,
    ).length;

    return {
      totalReviews,
      averageRating,
      recentCount,
    };
  }, [reviews]);

  function handleDelete(id: number) {
    deleteMutation.mutate(id);
  }

  function handleClearFilters() {
    setRating(undefined);
    setSearch("");
    setPageNumber(1);
  }

  function handlePreviousPage() {
    setPageNumber((prev) => Math.max(1, prev - 1));
  }

  function handleNextPage() {
    if (hasNextPage) {
      setPageNumber((prev) => prev + 1);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-ocean)]">
            Customer feedback
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--color-deep-ocean)] sm:text-4xl">
            Project Reviews
          </h1>
          <p className="mt-3 max-w-[680px] text-base leading-[1.7] text-[var(--color-muted)]">
            View, filter, and moderate customer reviews submitted through the website.
          </p>
        </div>
      </div>

      {queryError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-sm font-semibold text-red-700">{queryError}</p>
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-black/5 bg-white p-5 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--color-muted)]">Total reviews</p>
              <p className="mt-3 text-3xl font-bold text-[var(--color-deep-ocean)]">
                {reviewsQuery.isLoading ? "-" : stats.totalReviews}
              </p>
            </div>
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#eef6fb] text-[var(--color-ocean)]">
              <MessageSquare size={21} />
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-black/5 bg-white p-5 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--color-muted)]">Average rating</p>
              <p className="mt-3 text-3xl font-bold text-[var(--color-deep-ocean)]">
                {reviewsQuery.isLoading ? "-" : stats.averageRating.toFixed(1)}
              </p>
            </div>
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-orange-50 text-[var(--color-ocean)]">
              <Star size={21} />
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-black/5 bg-white p-5 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--color-muted)]">Last 7 days</p>
              <p className="mt-3 text-3xl font-bold text-[var(--color-deep-ocean)]">
                {reviewsQuery.isLoading ? "-" : stats.recentCount}
              </p>
            </div>
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#eff8ee] text-[#1f8f45]">
              <TrendingUp size={21} />
            </span>
          </div>
        </div>
      </section>

      <div className="overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <ReviewsProjectFilters
          rating={rating}
          search={search}
          onRatingChange={(value) => {
            setRating(value);
            setPageNumber(1);
          }}
          onSearchChange={(value) => {
            setSearch(value);
            setPageNumber(1);
          }}
          onClear={handleClearFilters}
        />

        <ReviewsProjectTable
          reviews={reviews}
          isLoading={reviewsQuery.isLoading}
          onDelete={handleDelete}
          isDeleting={deleteMutation.isPending}
        />
      </div>

      {!reviewsQuery.isLoading && reviews.length > 0 && (
        <div className="flex flex-col gap-3 rounded-lg border border-black/5 bg-white px-4 py-3 shadow-[0_12px_30px_rgba(0,69,96,0.06)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[var(--color-muted)]">Rows per page</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPageNumber(1);
              }}
              className="h-9 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)] focus:ring-4 focus:ring-[rgba(0,105,147,0.12)]"
            >
              {pageSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 text-sm font-semibold text-[var(--color-muted)]">
              Page {pageNumber}
            </span>
            <div className="flex gap-1">
              <button
                onClick={handlePreviousPage}
                disabled={pageNumber === 1}
                aria-label="Previous page"
                className="grid size-9 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)] transition hover:bg-[#f0f7fb] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNextPage}
                disabled={!hasNextPage}
                aria-label="Next page"
                className="grid size-9 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)] transition hover:bg-[#f0f7fb] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
