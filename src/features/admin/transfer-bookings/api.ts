import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type {
  ApiResponse,
  CompleteTransferBookingValues,
  CreateTransferBookingOptions,
  CreateTransferBookingValues,
  TransferBooking,
  TransferBookingByCustomerParams,
  TransferBookingByStatusParams,
  TransferBookingLanguage,
  TransferBookingListParams,
  UpdateTransferBookingStatusValues,
} from "./types";

function getJsonHeaders(
  language?: TransferBookingLanguage,
  includeContentType = false,
) {
  return {
    Accept: "application/json, text/plain, */*",
    ...(includeContentType ? { "Content-Type": "application/json" } : {}),
    ...(language ? { "Accept-Language": language } : {}),
  };
}

function buildPaginationQuery(params: TransferBookingListParams = {}) {
  const searchParams = new URLSearchParams();
  searchParams.set("pageNumber", String(params.pageNumber ?? 1));
  searchParams.set("pageSize", String(params.pageSize ?? 10));
  return searchParams.toString();
}

export async function createTransferBooking(
  values: CreateTransferBookingValues,
  options: CreateTransferBookingOptions = {},
) {
  const searchParams = new URLSearchParams({
    currency: options.currency ?? "USD",
  });
  const response = await adminFetch(
    `/api/TransferBooking/create?${searchParams.toString()}`,
    {
      method: "POST",
      headers: getJsonHeaders(options.language ?? "en", true),
      body: JSON.stringify(values),
    },
  );

  return parseApiResponse<ApiResponse<TransferBooking>>(
    response,
    "Unable to create transfer booking.",
  );
}

export async function completeTransferBooking(
  values: CompleteTransferBookingValues,
) {
  const response = await adminFetch(
    `/api/TransferBooking/${encodeURIComponent(values.bookingId)}/complete`,
    {
      method: "POST",
      headers: getJsonHeaders(values.language ?? "en", true),
      body: JSON.stringify({
        additionalHours: values.additionalHours,
      }),
    },
  );

  return parseApiResponse<ApiResponse<TransferBooking>>(
    response,
    "Unable to complete transfer booking.",
  );
}

export async function getTransferBookingById(
  id: string,
  language: TransferBookingLanguage = "en",
) {
  const response = await adminFetch(
    `/api/TransferBooking/${encodeURIComponent(id)}`,
    {
      headers: getJsonHeaders(language),
    },
  );

  return parseApiResponse<ApiResponse<TransferBooking>>(
    response,
    "Unable to load transfer booking.",
  );
}

export async function getTransferBookings(
  params: TransferBookingListParams = {},
) {
  const query = buildPaginationQuery(params);
  const response = await adminFetch(`/api/TransferBooking?${query}`, {
    headers: getJsonHeaders(params.language ?? "en"),
  });

  return parseApiResponse<ApiResponse<TransferBooking[]>>(
    response,
    "Unable to load transfer bookings.",
  );
}

export async function getTransferBookingsByStatus(
  params: TransferBookingByStatusParams,
) {
  const query = buildPaginationQuery(params);
  const response = await adminFetch(
    `/api/TransferBooking/status/${encodeURIComponent(String(params.status))}?${query}`,
    {
      headers: getJsonHeaders(params.language ?? "en"),
    },
  );

  return parseApiResponse<ApiResponse<TransferBooking[]>>(
    response,
    "Unable to load transfer bookings by status.",
  );
}

export async function getTransferBookingsByCustomer(
  params: TransferBookingByCustomerParams,
) {
  const query = buildPaginationQuery(params);
  const response = await adminFetch(
    `/api/TransferBooking/customer/${encodeURIComponent(params.email)}?${query}`,
    {
      headers: getJsonHeaders(params.language ?? "en"),
    },
  );

  return parseApiResponse<ApiResponse<TransferBooking[]>>(
    response,
    "Unable to load customer transfer bookings.",
  );
}

export async function updateTransferBookingStatus(
  values: UpdateTransferBookingStatusValues,
) {
  const response = await adminFetch("/api/TransferBooking/status", {
    method: "PATCH",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      id: values.id,
      status: values.status,
    }),
  });

  return parseApiResponse<ApiResponse<TransferBooking>>(
    response,
    "Unable to update transfer booking status.",
  );
}
