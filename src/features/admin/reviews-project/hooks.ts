"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  deleteReviewProject,
  getReviewProjectById,
  getReviewsProject,
} from "./api";
import type { ReviewProjectListParams } from "./types";

const reviewsProjectQueryKey = ["admin", "reviews-project"] as const;

export function useReviewsProjectQuery(params: ReviewProjectListParams) {
  return useQuery({
    queryKey: [...reviewsProjectQueryKey, params],
    queryFn: () => getReviewsProject(params),
  });
}

export function useReviewProjectQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...reviewsProjectQueryKey, "detail", id],
    queryFn: () => getReviewProjectById(id as number),
  });
}

export function useDeleteReviewProjectMutation() {
  return useAdminMutation((id: number) => deleteReviewProject(id), {
    queryKey: reviewsProjectQueryKey,
    successMessage: "Review deleted",
    successDescription: "The project review has been removed successfully.",
    errorMessage: "Unable to delete review",
  });
}
