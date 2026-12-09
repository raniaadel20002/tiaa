"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createTrip,
  deactivateTrip,
  deleteTripImage,
  getTripById,
  getTripByMarker,
  getTrips,
  getTripsByType,
  getTripTranslations,
  reactivateTrip,
  setPrimaryTripImage,
  updateTrip,
  uploadTripImages,
} from "./api";
import type { TripFormValues, TripLanguage, TripListParams } from "./types";

const tripsQueryKey = ["admin", "trips"] as const;

export function useTripsQuery(params: TripListParams) {
  return useQuery({
    queryKey: [...tripsQueryKey, params],
    queryFn: () => getTrips(params),
  });
}

export function useTripQuery(id: number | null, language: TripLanguage = "en") {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...tripsQueryKey, "detail", id, language],
    queryFn: () => getTripById(id as number, language),
  });
}

export function useTripTranslationsQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...tripsQueryKey, "translations", id],
    queryFn: () => getTripTranslations(id as number),
  });
}

export function useTripsByTypeQuery({
  enabled = true,
  language,
  pageNumber,
  pageSize,
  typeId,
}: {
  enabled?: boolean;
  language: TripLanguage;
  pageNumber: number;
  pageSize: number;
  typeId: number | null;
}) {
  return useQuery({
    enabled: enabled && Boolean(typeId),
    queryKey: [...tripsQueryKey, "type", typeId, pageNumber, pageSize, language],
    queryFn: () =>
      getTripsByType(typeId as number, { language, pageNumber, pageSize }),
  });
}

export function useTripMarkerQuery(
  markerId: string,
  language: TripLanguage,
) {
  return useQuery({
    enabled: Boolean(markerId.trim()),
    queryKey: [...tripsQueryKey, "marker", markerId, language],
    queryFn: () => getTripByMarker(markerId.trim(), language),
  });
}

export function useCreateTripMutation() {
  return useAdminMutation(
    (values: TripFormValues) => createTrip(values),
    {
      queryKey: tripsQueryKey,
      successMessage: "Trip created.",
      errorMessage: "Unable to create trip.",
    },
  );
}

export function useUpdateTripMutation() {
  return useAdminMutation(
    (values: TripFormValues) => updateTrip(values),
    {
      queryKey: tripsQueryKey,
      successMessage: "Trip updated.",
      errorMessage: "Unable to update trip.",
    },
  );
}

export function useDeactivateTripMutation() {
  return useAdminMutation((id: number) => deactivateTrip(id), {
    queryKey: tripsQueryKey,
    successMessage: "Trip deactivated.",
    errorMessage: "Unable to deactivate trip.",
  });
}

export function useReactivateTripMutation() {
  return useAdminMutation((id: number) => reactivateTrip(id), {
    queryKey: tripsQueryKey,
    successMessage: "Trip reactivated.",
    errorMessage: "Unable to reactivate trip.",
  });
}

export function useUploadTripImagesMutation() {
  return useAdminMutation(
    ({ files, id }: { files: File[]; id: number }) =>
      uploadTripImages(id, files),
    {
      queryKey: tripsQueryKey,
      successMessage: "Trip images uploaded.",
      errorMessage: "Unable to upload trip images.",
    },
  );
}

export function useDeleteTripImageMutation() {
  return useAdminMutation(
    ({ id, imageId }: { id: number; imageId: number }) =>
      deleteTripImage(id, imageId),
    {
      queryKey: tripsQueryKey,
      successMessage: "Trip image deleted.",
      errorMessage: "Unable to delete trip image.",
    },
  );
}

export function useSetPrimaryTripImageMutation() {
  return useAdminMutation(
    ({ id, imageId }: { id: number; imageId: number }) =>
      setPrimaryTripImage(id, imageId),
    {
      queryKey: tripsQueryKey,
      successMessage: "Primary trip image updated.",
      errorMessage: "Unable to update primary trip image.",
    },
  );
}
