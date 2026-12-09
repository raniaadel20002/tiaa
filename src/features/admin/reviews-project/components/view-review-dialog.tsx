import { X, Mail, Calendar } from "lucide-react";
import type { ReviewProject } from "../types";
import { ReviewRatingStars } from "./review-rating-stars";

type ViewReviewDialogProps = {
  review: ReviewProject;
  onClose: () => void;
};

export function ViewReviewDialog({ review, onClose }: ViewReviewDialogProps) {
  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#123739]/45 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#dfe9e6] bg-white p-5 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-[var(--color-deep-ocean)]">
              Review Details
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--color-muted)]">
              Review #{review.id}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close review"
            className="grid size-9 place-items-center rounded-lg border border-black/10 text-[var(--color-muted)] transition hover:bg-[#f0f7fb] hover:text-[var(--color-deep-ocean)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Rating */}
          <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <ReviewRatingStars rating={review.rate} size="lg" showNumber />
          </div>

          {/* Customer Info */}
          <div className="rounded-lg border border-gray-200 p-4">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
              Customer Information
            </h4>
            <div className="space-y-2">
              <p className="text-lg font-medium text-gray-900">
                {review.firstName} {review.lastName}
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="h-4 w-4" />
                <a
                  href={`mailto:${review.email}`}
                  className="hover:text-blue-600"
                >
                  {review.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(review.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Comment */}
          <div className="rounded-lg border border-gray-200 p-4">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
              Review Comment
            </h4>
            <p className="whitespace-pre-wrap text-gray-900">
              {review.comment}
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
