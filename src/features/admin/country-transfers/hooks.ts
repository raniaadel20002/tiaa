"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createCountryTransfer,
  deleteCountryTransfer,
  getCountryTransferById,
  getCountryTransfers,
  updateCountryTransfer,
} from "./api";
import {
  countryTransferLanguages,
  type CountryTransferLanguage,
  type CountryTransferListParams,
  type CreateCountryTransferValues,
  type UpdateCountryTransferValues,
} from "./types";

const countryTransfersQueryKey = ["admin", "country-transfers"] as const;

export function useCountryTransfersQuery(
  params: CountryTransferListParams = {},
) {
  return useQuery({
    queryKey: [...countryTransfersQueryKey, params],
    queryFn: () => getCountryTransfers(params),
  });
}

export function useCountryTransferQuery(
  id: number | null,
  language: CountryTransferLanguage = "en",
) {
  return useQuery({
    enabled: id !== null,
    queryKey: [...countryTransfersQueryKey, "id", id, language],
    queryFn: () => {
      if (id === null) {
        throw new Error("A country transfer ID is required.");
      }

      return getCountryTransferById(id, language);
    },
  });
}

export function useCountryTransferTranslationsQuery(id: number | null) {
  return useQuery({
    enabled: id !== null,
    queryKey: [...countryTransfersQueryKey, "translations", id],
    queryFn: async () => {
      const responses = await Promise.all(
        countryTransferLanguages.map((language) =>
          getCountryTransferById(id as number, language),
        ),
      );

      return countryTransferLanguages.reduce(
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

export function useCreateCountryTransferMutation() {
  return useAdminMutation(
    (values: CreateCountryTransferValues) => createCountryTransfer(values),
    {
      queryKey: countryTransfersQueryKey,
      successMessage: "Country transfer created.",
      errorMessage: "Unable to create country transfer.",
    },
  );
}

export function useUpdateCountryTransferMutation() {
  return useAdminMutation(
    (values: UpdateCountryTransferValues) => updateCountryTransfer(values),
    {
      queryKey: countryTransfersQueryKey,
      successMessage: "Country transfer updated.",
      errorMessage: "Unable to update country transfer.",
    },
  );
}

export function useDeleteCountryTransferMutation() {
  return useAdminMutation(
    (id: number) => deleteCountryTransfer(id),
    {
      queryKey: countryTransfersQueryKey,
      successMessage: "Country transfer deleted.",
      errorMessage: "Unable to delete country transfer.",
    },
  );
}
