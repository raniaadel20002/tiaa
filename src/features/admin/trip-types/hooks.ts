"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createTripType,
  deleteTripType,
  getTripTypeById,
  getTripTypes,
  updateTripType,
} from "./api";
import type { TripTypeFormValues, TripTypeListParams } from "./types";
import { tripTypeLanguages } from "./types";

const tripTypesQueryKey = ["admin", "trip-types"] as const;

export function useTripTypesQuery(params: TripTypeListParams) {
  return useQuery({
    queryKey: [...tripTypesQueryKey, params],
    queryFn: () => getTripTypes(params),
  });
}

export function useTripTypeTranslationsQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...tripTypesQueryKey, "translations", id],
    queryFn: async () => {
      const responses = await Promise.all(
        tripTypeLanguages.map((language) =>
          getTripTypeById(id as number, language),
        ),
      );

      return tripTypeLanguages.reduce(
        (names, language, index) => ({
          ...names,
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

export function useCreateTripTypeMutation() {
  return useAdminMutation((values: TripTypeFormValues) => createTripType(values), {
    queryKey: tripTypesQueryKey,
    successMessage: "Trip type created.",
    errorMessage: "Unable to create trip type.",
  });
}

export function useUpdateTripTypeMutation() {
  return useAdminMutation((values: TripTypeFormValues) => updateTripType(values), {
    queryKey: tripTypesQueryKey,
    successMessage: "Trip type updated.",
    errorMessage: "Unable to update trip type.",
  });
}

export function useDeleteTripTypeMutation() {
  return useAdminMutation((id: number) => deleteTripType(id), {
    queryKey: tripTypesQueryKey,
    successMessage: "Trip type deleted.",
    errorMessage: "Unable to delete trip type.",
  });
}
