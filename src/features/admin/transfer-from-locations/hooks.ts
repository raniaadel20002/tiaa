"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createTransferFromLocation,
  deleteTransferFromLocation,
  getTransferFromLocationById,
  getTransferFromLocations,
  updateTransferFromLocation,
} from "./api";
import {
  transferFromLocationLanguages,
  type CreateTransferFromLocationValues,
  type TransferFromLocationLanguage,
  type TransferFromLocationListParams,
  type UpdateTransferFromLocationValues,
} from "./types";

const transferFromLocationsQueryKey = [
  "admin",
  "transfer-from-locations",
] as const;

export function useTransferFromLocationsQuery(
  params: TransferFromLocationListParams = {},
) {
  return useQuery({
    queryKey: [...transferFromLocationsQueryKey, params],
    queryFn: () => getTransferFromLocations(params),
  });
}

export function useTransferFromLocationQuery(
  id: string | null,
  language: TransferFromLocationLanguage = "en",
) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...transferFromLocationsQueryKey, "id", id, language],
    queryFn: () => {
      if (!id) {
        throw new Error("A transfer location ID is required.");
      }

      return getTransferFromLocationById(id, language);
    },
  });
}

export function useTransferFromLocationTranslationsQuery(id: string | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...transferFromLocationsQueryKey, "translations", id],
    queryFn: async () => {
      const responses = await Promise.all(
        transferFromLocationLanguages.map((language) =>
          getTransferFromLocationById(id as string, language),
        ),
      );

      return transferFromLocationLanguages.reduce(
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

export function useCreateTransferFromLocationMutation() {
  return useAdminMutation(
    (values: CreateTransferFromLocationValues) =>
      createTransferFromLocation(values),
    {
      queryKey: transferFromLocationsQueryKey,
      successMessage: "Transfer location created.",
      errorMessage: "Unable to create transfer location.",
    },
  );
}

export function useUpdateTransferFromLocationMutation() {
  return useAdminMutation(
    (values: UpdateTransferFromLocationValues) =>
      updateTransferFromLocation(values),
    {
      queryKey: transferFromLocationsQueryKey,
      successMessage: "Transfer location updated.",
      errorMessage: "Unable to update transfer location.",
    },
  );
}

export function useDeleteTransferFromLocationMutation() {
  return useAdminMutation(
    (id: string) => deleteTransferFromLocation(id),
    {
      queryKey: transferFromLocationsQueryKey,
      successMessage: "Transfer location deleted.",
      errorMessage: "Unable to delete transfer location.",
    },
  );
}
