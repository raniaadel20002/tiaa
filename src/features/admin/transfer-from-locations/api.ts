import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type {
  ApiResponse,
  CreateTransferFromLocationValues,
  TransferFromLocation,
  TransferFromLocationLanguage,
  TransferFromLocationListParams,
  TransferFromLocationNames,
  UpdateTransferFromLocationValues,
} from "./types";

function getJsonHeaders(
  language?: TransferFromLocationLanguage,
  includeContentType = false,
) {
  return {
    Accept: "application/json, text/plain, */*",
    ...(includeContentType ? { "Content-Type": "application/json" } : {}),
    ...(language ? { "Accept-Language": language } : {}),
  };
}

function buildLocationNamesPayload(name: TransferFromLocationNames | string) {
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

export async function getTransferFromLocations(
  params: TransferFromLocationListParams = {},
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
    ? `/api/TransferFromLocations?${query}`
    : "/api/TransferFromLocations";

  const response = await adminFetch(path, {
    headers: getJsonHeaders(params.language ?? "en"),
  });

  return parseApiResponse<ApiResponse<TransferFromLocation[]>>(
    response,
    "Unable to load transfer locations.",
  );
}

export async function getTransferFromLocationById(
  id: string,
  language: TransferFromLocationLanguage = "en",
) {
  const response = await adminFetch(
    `/api/TransferFromLocations/${encodeURIComponent(id)}`,
    {
      headers: getJsonHeaders(language),
    },
  );

  return parseApiResponse<ApiResponse<TransferFromLocation>>(
    response,
    "Unable to load transfer location.",
  );
}

export async function createTransferFromLocation(
  values: CreateTransferFromLocationValues,
) {
  const response = await adminFetch("/api/TransferFromLocations", {
    method: "POST",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      name: buildLocationNamesPayload(values.name),
    }),
  });

  return parseApiResponse<ApiResponse<TransferFromLocation>>(
    response,
    "Unable to create transfer location.",
  );
}

export async function updateTransferFromLocation(
  values: UpdateTransferFromLocationValues,
) {
  const response = await adminFetch("/api/TransferFromLocations", {
    method: "PUT",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      id: values.id,
      name: buildLocationNamesPayload(values.name),
    }),
  });

  return parseApiResponse<ApiResponse<TransferFromLocation>>(
    response,
    "Unable to update transfer location.",
  );
}

export async function deleteTransferFromLocation(id: string) {
  const response = await adminFetch(
    `/api/TransferFromLocations/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: getJsonHeaders(),
    },
  );

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to delete transfer location.",
  );
}
