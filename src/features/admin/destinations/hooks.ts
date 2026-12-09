"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createDestination,
  deleteDestination,
  deleteDestinationImage,
  getDestinationById,
  getDestinations,
  updateDestination,
  updateDestinationImage,
} from "./api";
import type {
  DestinationFormValues,
  DestinationLanguage,
  DestinationListParams,
} from "./types";
import { destinationLanguages } from "./types";

const destinationsQueryKey = ["admin", "destinations"] as const;

export function useDestinationsQuery(params: DestinationListParams) {
  return useQuery({
    queryKey: [...destinationsQueryKey, params],
    queryFn: () => getDestinations(params),
  });
}

export function useDestinationQuery(
  id: number | null,
  language: DestinationLanguage,
) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...destinationsQueryKey, "detail", id, language],
    queryFn: () => getDestinationById(id as number, language),
  });
}

export function useDestinationTranslationsQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...destinationsQueryKey, "translations", id],
    queryFn: async () => {
      const responses = await Promise.all(
        destinationLanguages.map((language) =>
          getDestinationById(id as number, language),
        ),
      );

      return destinationLanguages.reduce(
        (translations, language, index) => ({
          ...translations,
          [language]: responses[index].data.name,
        }),
        {
          en: "",
          fr: "",
          ru: "",
          ro: "",
        },
      );
    },
  });
}

export function useCreateDestinationMutation() {
  return useAdminMutation(
    (values: DestinationFormValues) => createDestination(values),
    {
      queryKey: destinationsQueryKey,
      successMessage: "Destination created.",
      errorMessage: "Unable to create destination.",
    },
  );
}

export function useUpdateDestinationMutation() {
  return useAdminMutation(
    (values: DestinationFormValues) => updateDestination(values),
    {
      queryKey: destinationsQueryKey,
      successMessage: "Destination updated.",
      errorMessage: "Unable to update destination.",
    },
  );
}

export function useDeleteDestinationMutation() {
  return useAdminMutation(
    (id: number) => deleteDestination(id),
    {
      queryKey: destinationsQueryKey,
      successMessage: "Destination deleted.",
      errorMessage: "Unable to delete destination.",
    },
  );
}

export function useUpdateDestinationImageMutation() {
  return useAdminMutation(
    ({ id, imageFile }: { id: number; imageFile: File }) =>
      updateDestinationImage(id, imageFile),
    {
      queryKey: destinationsQueryKey,
      successMessage: "Destination image updated.",
      errorMessage: "Unable to update destination image.",
    },
  );
}

export function useDeleteDestinationImageMutation() {
  return useAdminMutation(
    (id: number) => deleteDestinationImage(id),
    {
      queryKey: destinationsQueryKey,
      successMessage: "Destination image deleted.",
      errorMessage: "Unable to delete destination image.",
    },
  );
}
