import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type {
  ApiResponse,
  CreateVehicleTypeTransferValues,
  UpdateVehicleTypeTransferValues,
  VehicleTypeTransfer,
  VehicleTypeTransferLanguage,
  VehicleTypeTransferListParams,
  VehicleTypeTransferNames,
} from "./types";

function getJsonHeaders(
  language?: VehicleTypeTransferLanguage,
  includeContentType = false,
) {
  return {
    Accept: "application/json, text/plain, */*",
    ...(includeContentType ? { "Content-Type": "application/json" } : {}),
    ...(language ? { "Accept-Language": language } : {}),
  };
}

function buildVehicleTypeNamesPayload(name: VehicleTypeTransferNames | string) {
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

export async function getVehicleTypeTransfers(
  params: VehicleTypeTransferListParams = {},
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
    ? `/api/VehicleTypeTransfer?${query}`
    : "/api/VehicleTypeTransfer";

  const response = await adminFetch(path, {
    headers: getJsonHeaders(params.language ?? "en"),
  });

  return parseApiResponse<ApiResponse<VehicleTypeTransfer[]>>(
    response,
    "Unable to load vehicle transfer types.",
  );
}

export async function getVehicleTypeTransferById(
  id: string,
  language: VehicleTypeTransferLanguage = "en",
) {
  const response = await adminFetch(
    `/api/VehicleTypeTransfer/${encodeURIComponent(id)}`,
    {
      headers: getJsonHeaders(language),
    },
  );

  return parseApiResponse<ApiResponse<VehicleTypeTransfer>>(
    response,
    "Unable to load vehicle transfer type.",
  );
}

export async function matchVehicleTypeTransferByPersons(
  persons: number,
  language: VehicleTypeTransferLanguage = "en",
) {
  const response = await adminFetch(
    `/api/VehicleTypeTransfer/match/${encodeURIComponent(String(persons))}`,
    {
      headers: getJsonHeaders(language),
    },
  );

  return parseApiResponse<ApiResponse<VehicleTypeTransfer>>(
    response,
    "Unable to match vehicle transfer type.",
  );
}

export async function createVehicleTypeTransfer(
  values: CreateVehicleTypeTransferValues,
) {
  const response = await adminFetch("/api/VehicleTypeTransfer", {
    method: "POST",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      name: buildVehicleTypeNamesPayload(values.name),
      fromPerson: values.fromPerson,
      toPerson: values.toPerson,
      additionalHoursUsd: values.additionalHoursUsd,
      discountPercentage: values.discountPercentage,
    }),
  });

  return parseApiResponse<ApiResponse<VehicleTypeTransfer>>(
    response,
    "Unable to create vehicle transfer type.",
  );
}

export async function updateVehicleTypeTransfer(
  values: UpdateVehicleTypeTransferValues,
) {
  const response = await adminFetch("/api/VehicleTypeTransfer", {
    method: "PUT",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      id: values.id,
      name: buildVehicleTypeNamesPayload(values.name),
      fromPerson: values.fromPerson,
      toPerson: values.toPerson,
      additionalHoursUsd: values.additionalHoursUsd,
      discountPercentage: values.discountPercentage,
    }),
  });

  return parseApiResponse<ApiResponse<VehicleTypeTransfer>>(
    response,
    "Unable to update vehicle transfer type.",
  );
}

export async function deleteVehicleTypeTransfer(id: string) {
  const response = await adminFetch(
    `/api/VehicleTypeTransfer/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: getJsonHeaders(),
    },
  );

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to delete vehicle transfer type.",
  );
}
