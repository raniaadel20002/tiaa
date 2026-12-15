import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type {
  ApiResponse,
  TransferLanguage,
  TransferMatchRequest,
  TransferMatchResult,
  TransferPreviewRequest,
  TransferPreviewResult,
  TransferRequestOptions,
} from "./types";

function getJsonHeaders(language: TransferLanguage = "en") {
  return {
    Accept: "application/json, text/plain, */*",
    "Content-Type": "application/json",
    "Accept-Language": language,
  };
}

function buildCurrencyQuery(currency = "USD") {
  const searchParams = new URLSearchParams({ currency });
  return searchParams.toString();
}

export async function matchTransfer(
  body: TransferMatchRequest,
  options: TransferRequestOptions = {},
) {
  const query = buildCurrencyQuery(options.currency ?? "USD");
  const response = await adminFetch(`/api/Transfer/match?${query}`, {
    method: "POST",
    headers: getJsonHeaders(options.language ?? "en"),
    body: JSON.stringify({
      fromLocationId: body.fromLocationId,
      toLocationId: body.toLocationId,
      adults: body.adults,
      children: body.children,
      tripType: body.tripType,
    }),
  });

  return parseApiResponse<ApiResponse<TransferMatchResult>>(
    response,
    "Unable to match transfer.",
  );
}

export async function previewTransfer(
  body: TransferPreviewRequest,
  options: TransferRequestOptions = {},
) {
  const query = buildCurrencyQuery(options.currency ?? "USD");
  const response = await adminFetch(`/api/Transfer/preview?${query}`, {
    method: "POST",
    headers: getJsonHeaders(options.language ?? "en"),
    body: JSON.stringify({
      fromLocationId: body.fromLocationId,
      toLocationId: body.toLocationId,
      adults: body.adults,
      children: body.children,
      tripType: body.tripType,
      additionalHours: body.additionalHours,
    }),
  });

  return parseApiResponse<ApiResponse<TransferPreviewResult>>(
    response,
    "Unable to preview transfer pricing.",
  );
}
