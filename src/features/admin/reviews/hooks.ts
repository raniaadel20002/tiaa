"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createReview,
  deleteReview,
  getReviewById,
  getReviews,
  getTripReviewAverage,
} from "./api";
import type { ReviewFormValues, ReviewListParams } from "./types";

const reviewsQueryKey = ["admin", "reviews"] as const;

export function useReviewsQuery(params: ReviewListParams) {
  return useQuery({
    queryKey: [...reviewsQueryKey, params],
    queryFn: () => getReviews(params),
  });
}

export function useReviewQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...reviewsQueryKey, "detail", id],
    queryFn: () => getReviewById(id as number),
  });
}

export function useTripReviewAverageQuery(tripId: number | null) {
  return useQuery({
    enabled: Boolean(tripId),
    queryKey: [...reviewsQueryKey, "average", tripId],
    queryFn: () => getTripReviewAverage(tripId as number),
  });
}

export function useCreateReviewMutation() {
  return useAdminMutation((values: ReviewFormValues) => createReview(values), {
    queryKey: reviewsQueryKey,
    successMessage: "Review created.",
    errorMessage: "Unable to create review.",
  });
}

export function useDeleteReviewMutation() {
  return useAdminMutation((id: number) => deleteReview(id), {
    queryKey: reviewsQueryKey,
    successMessage: "Review deleted.",
    errorMessage: "Unable to delete review.",
  });
}
