"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  confirmBooking,
  deleteBooking,
  finishBooking,
  getBookingById,
  getBookings,
} from "./api";
import type { BookingListParams } from "./types";

const bookingsQueryKey = ["admin", "bookings"] as const;

export function useBookingsQuery(params: BookingListParams) {
  return useQuery({
    queryKey: [...bookingsQueryKey, params],
    queryFn: () => getBookings(params),
  });
}

export function useBookingDetailQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...bookingsQueryKey, "detail", id],
    queryFn: () => getBookingById(id as number),
  });
}

export function useConfirmBookingMutation() {
  return useAdminMutation((id: number) => confirmBooking(id), {
    queryKey: bookingsQueryKey,
    successMessage: "Booking confirmed.",
    errorMessage: "Unable to confirm booking.",
  });
}

export function useFinishBookingMutation() {
  return useAdminMutation((id: number) => finishBooking(id), {
    queryKey: bookingsQueryKey,
    successMessage: "Booking marked as finished.",
    errorMessage: "Unable to finish booking.",
  });
}

export function useDeleteBookingMutation() {
  return useAdminMutation((id: number) => deleteBooking(id), {
    queryKey: bookingsQueryKey,
    successMessage: "Booking deleted.",
    errorMessage: "Unable to delete booking.",
  });
}
