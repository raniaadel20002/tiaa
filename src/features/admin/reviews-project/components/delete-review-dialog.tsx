"use client";

import { AdminDeletePopup } from "@/src/features/admin/shared/admin-delete-popup";
import type { ReviewProject } from "../types";

type DeleteReviewDialogProps = {
  review?: ReviewProject;
  isDeleting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function DeleteReviewDialog({
  review,
  isDeleting,
  onConfirm,
  onCancel,
}: DeleteReviewDialogProps) {
  const reviewerName = review
    ? `${review.firstName} ${review.lastName}`.trim()
    : "";

  return (
    <AdminDeletePopup
      title="Delete Review"
      message={
        reviewerName
          ? `Do you really want to delete the review from ${reviewerName}? This action cannot be undone.`
          : "Do you really want to delete this review? This action cannot be undone."
      }
      isPending={isDeleting}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />
  );
}
