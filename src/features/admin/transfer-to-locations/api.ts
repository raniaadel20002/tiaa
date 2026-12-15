import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type {
  ApiResponse,
  CreateTransferToLocationValues,
  TransferToLocation,
  TransferToLocationLanguage,
  TransferToLocationListParams,
  TransferToLocationNames,
  UpdateTransferToLocationValues,
} from "./types";

function getJsonHeaders(
  language?: TransferToLocationLanguage,
  includeContentType = false,
) {
  return {
    Accept: "application/json, text/plain, */*",
    ...(includeContentType ? { "Content-Type": "application/json" } : {}),
    ...(language ? { "Accept-Language": language } : {}),
  };
}

function buildLocationNamesPayload(name: TransferToLocationNames | string) {
  const names =
    typeof name === "string"
      ? { en: name, fr: name, ru: name, nl: name, de: name }
      : name;

  const en = (names.en || "").trim();
  const fr = (names.fr || en).trim();
  const ru = (names.ru || en).trim();
  const nl = (names.nl || en).trim();
  const de = (names.de || ru || en).trim();

  return { en, fr, ru, nl, de };
}

export async function getTransferToLocations(
  params: TransferToLocationListParams = {},
) {
  const searchParams = new URLSearchParams();

  if (params.pageNumber !== undefined) {
    searchParams.set("PageNumber", String(params.pageNumber));
  }
  if (params.pageSize !== undefined) {
    searchParams.set("PageSize", String(params.pageSize));
  }

  const query = searchParams.toString();
  const path = query
    ? `/api/TransferToLocations?${query}`
    : "/api/TransferToLocations";

  const response = await adminFetch(path, {
    headers: getJsonHeaders(params.language ?? "en"),
  });

  return parseApiResponse<ApiResponse<TransferToLocation[]>>(
    response,
    "Unable to load transfer destinations.",
  );
}

export async function getTransferToLocationById(
  id: string,
  language: TransferToLocationLanguage = "en",
) {
  const response = await adminFetch(
    `/api/TransferToLocations/${encodeURIComponent(id)}`,
    {
      headers: getJsonHeaders(language),
    },
  );

  return parseApiResponse<ApiResponse<TransferToLocation>>(
    response,
    "Unable to load transfer destination.",
  );
}

export async function createTransferToLocation(
  values: CreateTransferToLocationValues,
) {
  const response = await adminFetch("/api/TransferToLocations", {
    method: "POST",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      name: buildLocationNamesPayload(values.name),
    }),
  });

  return parseApiResponse<ApiResponse<TransferToLocation>>(
    response,
    "Unable to create transfer destination.",
  );
}

export async function updateTransferToLocation(
  values: UpdateTransferToLocationValues,
) {
  const response = await adminFetch("/api/TransferToLocations", {
    method: "PUT",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      id: values.id,
      name: buildLocationNamesPayload(values.name),
    }),
  });

  return parseApiResponse<ApiResponse<TransferToLocation>>(
    response,
    "Unable to update transfer destination.",
  );
}

export async function deleteTransferToLocation(id: string) {
  const response = await adminFetch(
    `/api/TransferToLocations/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: getJsonHeaders(),
    },
  );

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to delete transfer destination.",
  );
}
