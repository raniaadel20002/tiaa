"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import type { CountryTransfer } from "@/src/features/admin/country-transfers/types";
import type {
  CreateTransferBookingValues,
  TransferBooking,
} from "@/src/features/admin/transfer-bookings/types";
import type { TransferFromLocation } from "@/src/features/admin/transfer-from-locations/types";
import type { TransferToLocation } from "@/src/features/admin/transfer-to-locations/types";
import type {
  TransferPreviewRequest,
  TransferPreviewResult,
} from "@/src/features/admin/transfers/types";
import type { AppLocale } from "@/src/i18n/locales";
import { getApiUrl, getLanguageHeaders } from "@/src/shared/config/api";

type ApiResponse<TData> = {
  success?: boolean;
  Success?: boolean;
  message?: string;
  Message?: string;
  data?: TData;
  Data?: TData;
};

type ErrorPayload = {
  Message?: string;
  message?: string;
  detail?: string;
  title?: string;
};

function extractBackendMessage(json: unknown): string | undefined {
  if (!json || typeof json !== "object") {
    return typeof json === "string" && json.trim() ? json.trim() : undefined;
  }

  const obj = json as ErrorPayload;
  const candidate = obj.Message || obj.message || obj.detail || obj.title;
  return typeof candidate === "string" && candidate.trim()
    ? candidate.trim()
    : undefined;
}

async function readApiResponse<TData>(
  response: Response,
  fallbackMessage: string,
): Promise<TData> {
  const text = await response.text();
  let json: unknown = null;

  if (text) {
    try {
      json = JSON.parse(text) as unknown;
    } catch {
      if (!response.ok) {
        throw new Error(text.trim() || fallbackMessage);
      }
      throw new Error("Invalid response from server.");
    }
  }

  if (!response.ok) {
    throw new Error(extractBackendMessage(json) || fallbackMessage);
  }

  const typed = json as ApiResponse<TData> | null;
  const isSuccess = typed?.success ?? typed?.Success;
  if (!typed || isSuccess !== true) {
    throw new Error(extractBackendMessage(typed) || fallbackMessage);
  }

  return (typed.data ?? typed.Data) as TData;
}

async function fetchPublicList<TItem>(
  path: string,
  locale: AppLocale,
  fallbackMessage: string,
): Promise<TItem[]> {
  const response = await fetch(getApiUrl(path), {
    headers: {
      Accept: "application/json, text/plain, */*",
      ...getLanguageHeaders(locale),
    },
  });

  return readApiResponse<TItem[]>(response, fallbackMessage);
}

export async function previewPublicTransfer(
  body: TransferPreviewRequest,
  locale: AppLocale,
  currency = "USD",
): Promise<TransferPreviewResult> {
  const searchParams = new URLSearchParams({ currency });
  const response = await fetch(
    getApiUrl(`/api/Transfer/preview?${searchParams.toString()}`),
    {
      method: "POST",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json",
        ...getLanguageHeaders(locale),
      },
      body: JSON.stringify(body),
    },
  );

  return readApiResponse<TransferPreviewResult>(
    response,
    "Unable to calculate transfer price for this route.",
  );
}

export async function createPublicTransferBooking(
  body: CreateTransferBookingValues,
  locale: AppLocale,
  currency = "USD",
): Promise<TransferBooking> {
  const searchParams = new URLSearchParams({ currency });
  const response = await fetch(
    getApiUrl(`/api/TransferBooking/create?${searchParams.toString()}`),
    {
      method: "POST",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json",
        ...getLanguageHeaders(locale),
      },
      body: JSON.stringify(body),
    },
  );

  return readApiResponse<TransferBooking>(
    response,
    "Unable to create transfer reservation.",
  );
}

export function usePublicFromLocationsQuery() {
  const locale = useLocale() as AppLocale;
  return useQuery({
    queryKey: ["public", "transfer-from-locations", locale],
    queryFn: () =>
      fetchPublicList<TransferFromLocation>(
        "/api/TransferFromLocations?PageNumber=1&PageSize=100",
        locale,
        "Unable to load pickup locations.",
      ),
    staleTime: 1000 * 60 * 5,
  });
}

export function usePublicToLocationsQuery() {
  const locale = useLocale() as AppLocale;
  return useQuery({
    queryKey: ["public", "transfer-to-locations", locale],
    queryFn: () =>
      fetchPublicList<TransferToLocation>(
        "/api/TransferToLocations?PageNumber=1&PageSize=100",
        locale,
        "Unable to load drop-off locations.",
      ),
    staleTime: 1000 * 60 * 5,
  });
}

export function usePublicTransferCountriesQuery() {
  const locale = useLocale() as AppLocale;
  return useQuery({
    queryKey: ["public", "country-transfers", locale],
    queryFn: () =>
      fetchPublicList<CountryTransfer>(
        "/api/CountryTransfer?PageNumber=1&PageSize=100",
        locale,
        "Unable to load countries.",
      ),
    staleTime: 1000 * 60 * 5,
  });
}

export function usePublicTransferPreviewQuery(
  params: TransferPreviewRequest | null,
  currency = "USD",
) {
  const locale = useLocale() as AppLocale;
  return useQuery({
    enabled: Boolean(params?.fromLocationId && params?.toLocationId),
    queryKey: ["public", "transfer-preview", locale, currency, params],
    queryFn: () => {
      if (!params) {
        throw new Error("Select pickup and drop-off locations.");
      }
      return previewPublicTransfer(params, locale, currency);
    },
    retry: false,
  });
}

export function useCreatePublicTransferBookingMutation(currency = "USD") {
  const locale = useLocale() as AppLocale;
  return useMutation({
    mutationFn: (body: CreateTransferBookingValues) =>
      createPublicTransferBooking(body, locale, currency),
  });
}
