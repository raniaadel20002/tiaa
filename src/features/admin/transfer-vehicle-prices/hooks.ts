"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createTransferVehiclePrice,
  deleteTransferVehiclePrice,
  getTransferVehiclePriceById,
  getTransferVehiclePrices,
  updateTransferVehiclePrice,
} from "./api";
import type {
  CreateTransferVehiclePriceValues,
  TransferVehiclePriceLanguage,
  TransferVehiclePriceListParams,
  UpdateTransferVehiclePriceValues,
} from "./types";

const transferVehiclePricesQueryKey = [
  "admin",
  "transfer-vehicle-prices",
] as const;

export function useTransferVehiclePricesQuery(
  params: TransferVehiclePriceListParams = {},
) {
  return useQuery({
    queryKey: [...transferVehiclePricesQueryKey, params],
    queryFn: () => getTransferVehiclePrices(params),
  });
}

export function useTransferVehiclePriceQuery(
  id: string | null,
  language: TransferVehiclePriceLanguage = "en",
) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...transferVehiclePricesQueryKey, "id", id, language],
    queryFn: () => {
      if (!id) {
        throw new Error("A transfer vehicle price ID is required.");
      }

      return getTransferVehiclePriceById(id, language);
    },
  });
}

export function useCreateTransferVehiclePriceMutation() {
  return useAdminMutation(
    (values: CreateTransferVehiclePriceValues) =>
      createTransferVehiclePrice(values),
    {
      queryKey: transferVehiclePricesQueryKey,
      successMessage: "Transfer vehicle price created.",
      errorMessage: "Unable to create transfer vehicle price.",
    },
  );
}

export function useUpdateTransferVehiclePriceMutation() {
  return useAdminMutation(
    (values: UpdateTransferVehiclePriceValues) =>
      updateTransferVehiclePrice(values),
    {
      queryKey: transferVehiclePricesQueryKey,
      successMessage: "Transfer vehicle price updated.",
      errorMessage: "Unable to update transfer vehicle price.",
    },
  );
}

export function useDeleteTransferVehiclePriceMutation() {
  return useAdminMutation(
    (id: string) => deleteTransferVehiclePrice(id),
    {
      queryKey: transferVehiclePricesQueryKey,
      successMessage: "Transfer vehicle price deleted.",
      errorMessage: "Unable to delete transfer vehicle price.",
    },
  );
}
