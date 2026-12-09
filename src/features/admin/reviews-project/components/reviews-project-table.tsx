import { Eye, Loader2, MessageSquareText, Trash2 } from "lucide-react";
import { useState } from "react";
import type { ReviewProject } from "../types";
import { ReviewRatingStars } from "./review-rating-stars";
import { DeleteReviewDialog } from "./delete-review-dialog";
import { ViewReviewDialog } from "./view-review-dialog";

type ReviewsProjectTableProps = {
  reviews: ReviewProject[];
  isLoading: boolean;
  onDelete: (id: number) => void;
  isDeleting: boolean;
};

export function ReviewsProjectTable({
  reviews,
  isLoading,
  onDelete,
  isDeleting,
}: ReviewsProjectTableProps) {
  const [reviewToDelete, setReviewToDelete] = useState<ReviewProject | null>(
    null,
  );
  const [reviewToView, setReviewToView] = useState<ReviewProject | null>(null);

  if (isLoading) {
    return (
      <div className="flex h-72 items-center justify-center gap-3 text-sm font-semibold text-[var(--color-muted)]">
        <Loader2 className="animate-spin" size={22} />
        Loading reviews
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-[#eef6fb] text-[var(--color-ocean)]">
          <MessageSquareText size={23} />
        </span>
        <p className="mt-4 font-bold text-[var(--color-deep-ocean)]">No reviews found</p>
        <p className="mt-2 max-w-[390px] text-sm leading-6 text-[var(--color-muted)]">
          No reviews found. Users can submit reviews via the website.
        </p>
      </div>
    );
  }

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function handleDeleteConfirm() {
    if (reviewToDelete) {
      onDelete(reviewToDelete.id);
      setReviewToDelete(null);
    }
  }

  return (
    <>
      <div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px]">
            <thead className="border-b border-black/5 bg-[#fbfdff]">
              <tr>
                <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Customer
                </th>
                <th className="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Email
                </th>
                <th className="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Rating
                </th>
                <th className="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Comment
                </th>
                <th className="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Date
                </th>
                <th className="px-5 py-3.5 text-right text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {reviews.map((review) => (
                <tr key={review.id} className="group transition hover:bg-[#f9fbff]">
                  <td className="whitespace-nowrap px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#eff6f5] text-sm font-bold text-[var(--color-deep-ocean)]">
                        {`${review.firstName?.[0] ?? ""}${review.lastName?.[0] ?? ""}`.toUpperCase()}
                      </span>
                      <p className="font-bold text-[var(--color-deep-ocean)]">
                        {review.firstName} {review.lastName}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-sm text-[var(--color-muted)]">{review.email}</p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4">
                    <ReviewRatingStars rating={review.rate} size="sm" />
                  </td>
                  <td className="max-w-xs px-4 py-4">
                    <p className="truncate text-sm text-[var(--color-deep-ocean)]">
                      {review.comment.length > 60
                        ? `${review.comment.slice(0, 60)}...`
                        : review.comment}
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-[var(--color-muted)]">
                    {formatDate(review.createdAt)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setReviewToView(review)}
                        aria-label={`View review by ${review.firstName}`}
                        className="grid size-9 place-items-center rounded-lg border border-black/10 text-[var(--color-ocean)] transition hover:border-[var(--color-ocean)] hover:bg-[#eef6fb]"
                        title="View full review"
                      >
                        <Eye size={17} />
                      </button>
                      <button
                        onClick={() => setReviewToDelete(review)}
                        aria-label={`Delete review by ${review.firstName}`}
                        className="grid size-9 place-items-center rounded-lg border border-black/10 text-red-600 transition hover:border-red-200 hover:bg-red-50"
                        title="Delete review"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {reviewToDelete && (
        <DeleteReviewDialog
          review={reviewToDelete}
          isDeleting={isDeleting}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setReviewToDelete(null)}
        />
      )}

      {reviewToView && (
        <ViewReviewDialog
          review={reviewToView}
          onClose={() => setReviewToView(null)}
        />
      )}
    </>
  );
}
