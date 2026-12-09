import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type {
  ApiResponse,
  ReviewProject,
  ReviewProjectListParams,
} from "./types";

function getJsonHeaders() {
  return {
    Accept: "application/json, text/plain, */*",
  };
}

export async function getReviewsProject(params: ReviewProjectListParams) {
  const searchParams = new URLSearchParams();
  searchParams.set("pageNumber", String(params.pageNumber));
  searchParams.set("pageSize", String(params.pageSize));

  if (params.rating) {
    searchParams.set("rating", String(params.rating));
  }

  if (params.search?.trim()) {
    searchParams.set("search", params.search.trim());
  }

  const response = await adminFetch(`/api/ReviewsProject?${searchParams}`, {
    headers: getJsonHeaders(),
  });

  return parseApiResponse<ApiResponse<ReviewProject[]>>(
    response,
    "Unable to load project reviews.",
  );
}

export async function getReviewProjectById(id: number) {
  const response = await adminFetch(`/api/ReviewsProject/${id}`, {
    headers: getJsonHeaders(),
  });

  return parseApiResponse<ApiResponse<ReviewProject>>(
    response,
    "Unable to load project review.",
  );
}

export async function deleteReviewProject(id: number) {
  const response = await adminFetch(`/api/ReviewsProject/${id}`, {
    method: "DELETE",
    headers: getJsonHeaders(),
  });

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to delete project review.",
  );
}
