"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  completeTransferBooking,
  createTransferBooking,
  getTransferBookingById,
  getTransferBookings,
  getTransferBookingsByCustomer,
  getTransferBookingsByStatus,
  updateTransferBookingStatus,
} from "./api";
import type {
  CompleteTransferBookingValues,
  CreateTransferBookingOptions,
  CreateTransferBookingValues,
  TransferBookingByCustomerParams,
  TransferBookingByStatusParams,
  TransferBookingLanguage,
  TransferBookingListParams,
  UpdateTransferBookingStatusValues,
} from "./types";

const transferBookingsQueryKey = ["admin", "transfer-bookings"] as const;

export function useTransferBookingsQuery(
  params: TransferBookingListParams = {},
) {
  return useQuery({
    queryKey: [...transferBookingsQueryKey, params],
    queryFn: () => getTransferBookings(params),
  });
}

export function useTransferBookingQuery(
  id: string | null,
  language: TransferBookingLanguage = "en",
) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...transferBookingsQueryKey, "id", id, language],
    queryFn: () => {
      if (!id) {
        throw new Error("A transfer booking ID is required.");
      }

      return getTransferBookingById(id, language);
    },
  });
}

export function useTransferBookingsByStatusQuery(
  params: TransferBookingByStatusParams | null,
) {
  return useQuery({
    enabled: params !== null,
    queryKey: [...transferBookingsQueryKey, "status", params],
    queryFn: () => {
      if (!params) {
        throw new Error("A transfer booking status is required.");
      }

      return getTransferBookingsByStatus(params);
    },
  });
}

export function useTransferBookingsByCustomerQuery(
  params: TransferBookingByCustomerParams | null,
) {
  return useQuery({
    enabled: Boolean(params?.email),
    queryKey: [...transferBookingsQueryKey, "customer", params],
    queryFn: () => {
      if (!params?.email) {
        throw new Error("A customer email is required.");
      }

      return getTransferBookingsByCustomer(params);
    },
  });
}

export function useCreateTransferBookingMutation() {
  return useAdminMutation(
    ({
      values,
      options,
    }: {
      values: CreateTransferBookingValues;
      options?: CreateTransferBookingOptions;
    }) => createTransferBooking(values, options),
    {
      queryKey: transferBookingsQueryKey,
      successMessage: "Transfer booking created.",
      errorMessage: "Unable to create transfer booking.",
    },
  );
}

export function useCompleteTransferBookingMutation() {
  return useAdminMutation(
    (values: CompleteTransferBookingValues) => completeTransferBooking(values),
    {
      queryKey: transferBookingsQueryKey,
      successMessage: "Transfer booking completed.",
      errorMessage: "Unable to complete transfer booking.",
    },
  );
}

export function useUpdateTransferBookingStatusMutation() {
  return useAdminMutation(
    (values: UpdateTransferBookingStatusValues) =>
      updateTransferBookingStatus(values),
    {
      queryKey: transferBookingsQueryKey,
      successMessage: "Transfer booking status updated.",
      errorMessage: "Unable to update transfer booking status.",
    },
  );
}
