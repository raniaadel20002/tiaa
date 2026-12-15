import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type {
  ApiResponse,
  CountryTransfer,
  CountryTransferLanguage,
  CountryTransferListParams,
  CountryTransferNames,
  CreateCountryTransferValues,
  UpdateCountryTransferValues,
} from "./types";

function getJsonHeaders(
  language?: CountryTransferLanguage,
  includeContentType = false,
) {
  return {
    Accept: "application/json, text/plain, */*",
    ...(includeContentType ? { "Content-Type": "application/json" } : {}),
    ...(language ? { "Accept-Language": language } : {}),
  };
}

function buildCountryNamesPayload(name: CountryTransferNames | string) {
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

export async function getCountryTransfers(
  params: CountryTransferListParams = {},
) {
  const searchParams = new URLSearchParams();

  if (params.pageNumber !== undefined) {
    searchParams.set("PageNumber", String(params.pageNumber));
  }
  if (params.pageSize !== undefined) {
    searchParams.set("PageSize", String(params.pageSize));
  }

  const query = searchParams.toString();
  const path = query ? `/api/CountryTransfer?${query}` : "/api/CountryTransfer";

  const response = await adminFetch(path, {
    headers: getJsonHeaders(params.language ?? "en"),
  });

  return parseApiResponse<ApiResponse<CountryTransfer[]>>(
    response,
    "Unable to load country transfers.",
  );
}

export async function getCountryTransferById(
  id: number,
  language: CountryTransferLanguage = "en",
) {
  const response = await adminFetch(
    `/api/CountryTransfer/${encodeURIComponent(String(id))}`,
    {
      headers: getJsonHeaders(language),
    },
  );

  return parseApiResponse<ApiResponse<CountryTransfer>>(
    response,
    "Unable to load country transfer.",
  );
}

export async function createCountryTransfer(
  values: CreateCountryTransferValues,
) {
  const response = await adminFetch("/api/CountryTransfer", {
    method: "POST",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      name: buildCountryNamesPayload(values.name),
      code: values.code.trim(),
    }),
  });

  return parseApiResponse<ApiResponse<CountryTransfer>>(
    response,
    "Unable to create country transfer.",
  );
}

export async function updateCountryTransfer(
  values: UpdateCountryTransferValues,
) {
  const response = await adminFetch("/api/CountryTransfer", {
    method: "PUT",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      id: values.id,
      name: buildCountryNamesPayload(values.name),
      code: values.code.trim(),
    }),
  });

  return parseApiResponse<ApiResponse<CountryTransfer>>(
    response,
    "Unable to update country transfer.",
  );
}

export async function deleteCountryTransfer(id: number) {
  const response = await adminFetch(
    `/api/CountryTransfer/${encodeURIComponent(String(id))}`,
    {
      method: "DELETE",
      headers: getJsonHeaders(),
    },
  );

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to delete country transfer.",
  );
}
