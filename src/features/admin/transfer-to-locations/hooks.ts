"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createTransferToLocation,
  deleteTransferToLocation,
  getTransferToLocationById,
  getTransferToLocations,
  updateTransferToLocation,
} from "./api";
import {
  transferToLocationLanguages,
  type CreateTransferToLocationValues,
  type TransferToLocationLanguage,
  type TransferToLocationListParams,
  type UpdateTransferToLocationValues,
} from "./types";

const transferToLocationsQueryKey = [
  "admin",
  "transfer-to-locations",
] as const;

export function useTransferToLocationsQuery(
  params: TransferToLocationListParams = {},
) {
  return useQuery({
    queryKey: [...transferToLocationsQueryKey, params],
    queryFn: () => getTransferToLocations(params),
  });
}

export function useTransferToLocationQuery(
  id: string | null,
  language: TransferToLocationLanguage = "en",
) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...transferToLocationsQueryKey, "id", id, language],
    queryFn: () => {
      if (!id) {
        throw new Error("A transfer destination ID is required.");
      }

      return getTransferToLocationById(id, language);
    },
  });
}

export function useTransferToLocationTranslationsQuery(id: string | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...transferToLocationsQueryKey, "translations", id],
    queryFn: async () => {
      const responses = await Promise.all(
        transferToLocationLanguages.map((language) =>
          getTransferToLocationById(id as string, language),
        ),
      );

      return transferToLocationLanguages.reduce(
        (names, language, index) => ({
          ...names,
          [language]: responses[index].data.name,
        }),
        {
          en: "",
          fr: "",
          ru: "",
        },
      );
    },
  });
}

export function useCreateTransferToLocationMutation() {
  return useAdminMutation(
    (values: CreateTransferToLocationValues) =>
      createTransferToLocation(values),
    {
      queryKey: transferToLocationsQueryKey,
      successMessage: "Transfer destination created.",
      errorMessage: "Unable to create transfer destination.",
    },
  );
}

export function useUpdateTransferToLocationMutation() {
  return useAdminMutation(
    (values: UpdateTransferToLocationValues) =>
      updateTransferToLocation(values),
    {
      queryKey: transferToLocationsQueryKey,
      successMessage: "Transfer destination updated.",
      errorMessage: "Unable to update transfer destination.",
    },
  );
}

export function useDeleteTransferToLocationMutation() {
  return useAdminMutation(
    (id: string) => deleteTransferToLocation(id),
    {
      queryKey: transferToLocationsQueryKey,
      successMessage: "Transfer destination deleted.",
      errorMessage: "Unable to delete transfer destination.",
    },
  );
}
