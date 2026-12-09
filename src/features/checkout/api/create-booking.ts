import { useMutation } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { getApiUrl, getLanguageHeaders } from "@/src/shared/config/api";
import type { AppLocale } from "@/src/i18n/locales";

export interface TripBookingInput {
  tripId: number;
  noAdult: number;
  noChild: number;
  leaveDate: string; // YYYY-MM-DD
}

export interface CreateBookingPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  code: string | null;
  nationality: string;
  hotelName?: string;
  roomNo?: string;
  tripsBookings: TripBookingInput[];
}

export interface BookingResponseData {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nationality: string;
  bookingDate: string;
  hotelName: string;
  roomNo: string;
  totalPrice: number;
  status: string;
  createdAt: string;
  tripsBookings: {
    id: number;
    tripId: number;
    title: string;
    priceForChild: number;
    priceForAdult: number;
    noAdult: number;
    noChild: number;
    leaveDate: string;
    subTotal: number;
  }[];
}

interface CreateBookingResponse {
  success?: boolean;
  Success?: boolean;
  message?: string;
  Message?: string;
  data?: BookingResponseData | null;
  Data?: BookingResponseData | null;
}

async function createBooking(
  payload: CreateBookingPayload,
  locale: AppLocale,
): Promise<BookingResponseData> {
  const response = await fetch(getApiUrl("/api/Bookings"), {
    method: "POST",
    headers: {
      "Accept": "text/plain",
      "Content-Type": "application/json",
      ...getLanguageHeaders(locale),
    },
    body: JSON.stringify(payload),
  });

  const json: CreateBookingResponse = await response.json();
  const success = json.success ?? json.Success;
  const message = json.message || json.Message;

  if (!response.ok || success !== true) {
    throw new Error(message || `Failed to create booking (${response.status})`);
  }

  const data = json.data ?? json.Data;
  if (!data) {
    throw new Error("Booking succeeded but no booking details were returned.");
  }

  return data;
}

export function useCreateBookingMutation() {
  const locale = useLocale() as AppLocale;

  return useMutation({
    mutationFn: (payload: CreateBookingPayload) =>
      createBooking(payload, locale),
  });
}
