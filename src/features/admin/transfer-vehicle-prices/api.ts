import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type {
  ApiResponse,
  CreateTransferVehiclePriceValues,
  TransferVehiclePrice,
  TransferVehiclePriceLanguage,
  TransferVehiclePriceListParams,
  UpdateTransferVehiclePriceValues,
} from "./types";

function getJsonHeaders(
  language?: TransferVehiclePriceLanguage,
  includeContentType = false,
) {
  return {
    Accept: "application/json, text/plain, */*",
    ...(includeContentType ? { "Content-Type": "application/json" } : {}),
    ...(language ? { "Accept-Language": language } : {}),
  };
}

export async function getTransferVehiclePrices(
  params: TransferVehiclePriceListParams = {},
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
    ? `/api/TransferVehiclePrice?${query}`
    : "/api/TransferVehiclePrice";

  const response = await adminFetch(path, {
    headers: getJsonHeaders(params.language ?? "en"),
  });

  return parseApiResponse<ApiResponse<TransferVehiclePrice[]>>(
    response,
    "Unable to load transfer vehicle prices.",
  );
}

export async function getTransferVehiclePriceById(
  id: string,
  language: TransferVehiclePriceLanguage = "en",
) {
  const response = await adminFetch(
    `/api/TransferVehiclePrice/${encodeURIComponent(id)}`,
    {
      headers: getJsonHeaders(language),
    },
  );

  return parseApiResponse<ApiResponse<TransferVehiclePrice>>(
    response,
    "Unable to load transfer vehicle price.",
  );
}

export async function createTransferVehiclePrice(
  values: CreateTransferVehiclePriceValues,
) {
  const response = await adminFetch("/api/TransferVehiclePrice", {
    method: "POST",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      vehicleTypeTransferId: values.vehicleTypeTransferId,
      fromId: values.fromId,
      toId: values.toId,
      priceUsd: values.priceUsd,
    }),
  });

  return parseApiResponse<ApiResponse<TransferVehiclePrice>>(
    response,
    "Unable to create transfer vehicle price.",
  );
}

export async function updateTransferVehiclePrice(
  values: UpdateTransferVehiclePriceValues,
) {
  const response = await adminFetch("/api/TransferVehiclePrice", {
    method: "PUT",
    headers: getJsonHeaders(undefined, true),
    body: JSON.stringify({
      id: values.id,
      vehicleTypeTransferId: values.vehicleTypeTransferId,
      fromId: values.fromId,
      toId: values.toId,
      priceUsd: values.priceUsd,
    }),
  });

  return parseApiResponse<ApiResponse<TransferVehiclePrice>>(
    response,
    "Unable to update transfer vehicle price.",
  );
}

export async function deleteTransferVehiclePrice(id: string) {
  const response = await adminFetch(
    `/api/TransferVehiclePrice/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: getJsonHeaders(),
    },
  );

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to delete transfer vehicle price.",
  );
}
