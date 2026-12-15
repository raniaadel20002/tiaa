"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createVehicleTypeTransfer,
  deleteVehicleTypeTransfer,
  getVehicleTypeTransferById,
  getVehicleTypeTransfers,
  matchVehicleTypeTransferByPersons,
  updateVehicleTypeTransfer,
} from "./api";
import {
  vehicleTypeTransferLanguages,
  type CreateVehicleTypeTransferValues,
  type UpdateVehicleTypeTransferValues,
  type VehicleTypeTransferLanguage,
  type VehicleTypeTransferListParams,
} from "./types";

const vehicleTypeTransfersQueryKey = [
  "admin",
  "vehicle-type-transfers",
] as const;

export function useVehicleTypeTransfersQuery(
  params: VehicleTypeTransferListParams = {},
) {
  return useQuery({
    queryKey: [...vehicleTypeTransfersQueryKey, params],
    queryFn: () => getVehicleTypeTransfers(params),
  });
}

export function useVehicleTypeTransferQuery(
  id: string | null,
  language: VehicleTypeTransferLanguage = "en",
) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...vehicleTypeTransfersQueryKey, "id", id, language],
    queryFn: () => {
      if (!id) {
        throw new Error("A vehicle transfer type ID is required.");
      }

      return getVehicleTypeTransferById(id, language);
    },
  });
}

export function useMatchVehicleTypeTransferQuery(
  persons: number | null,
  language: VehicleTypeTransferLanguage = "en",
) {
  return useQuery({
    enabled: persons !== null && persons > 0,
    queryKey: [...vehicleTypeTransfersQueryKey, "match", persons, language],
    queryFn: () => {
      if (persons === null || persons <= 0) {
        throw new Error("A valid person count is required.");
      }

      return matchVehicleTypeTransferByPersons(persons, language);
    },
  });
}

export function useVehicleTypeTransferTranslationsQuery(id: string | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...vehicleTypeTransfersQueryKey, "translations", id],
    queryFn: async () => {
      const responses = await Promise.all(
        vehicleTypeTransferLanguages.map((language) =>
          getVehicleTypeTransferById(id as string, language),
        ),
      );

      return vehicleTypeTransferLanguages.reduce(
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

export function useCreateVehicleTypeTransferMutation() {
  return useAdminMutation(
    (values: CreateVehicleTypeTransferValues) =>
      createVehicleTypeTransfer(values),
    {
      queryKey: vehicleTypeTransfersQueryKey,
      successMessage: "Vehicle transfer type created.",
      errorMessage: "Unable to create vehicle transfer type.",
    },
  );
}

export function useUpdateVehicleTypeTransferMutation() {
  return useAdminMutation(
    (values: UpdateVehicleTypeTransferValues) =>
      updateVehicleTypeTransfer(values),
    {
      queryKey: vehicleTypeTransfersQueryKey,
      successMessage: "Vehicle transfer type updated.",
      errorMessage: "Unable to update vehicle transfer type.",
    },
  );
}

export function useDeleteVehicleTypeTransferMutation() {
  return useAdminMutation(
    (id: string) => deleteVehicleTypeTransfer(id),
    {
      queryKey: vehicleTypeTransfersQueryKey,
      successMessage: "Vehicle transfer type deleted.",
      errorMessage: "Unable to delete vehicle transfer type.",
    },
  );
}
