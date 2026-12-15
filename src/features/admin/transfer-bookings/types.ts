import {
  adminContentLanguages,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";

export const transferBookingLanguages = adminContentLanguages;

export type TransferBookingLanguage = AdminContentLanguage;

export type TransferBookingStatusValue = 0 | 1 | 2 | 3;

export type TransferBookingPricing = {
  outboundPriceUsd: number;
  returnPriceUsd: number;
  combinedPriceUsd: number;
  discountPercentage: number;
  discountAmountUsd: number;
  additionalHoursRateUsd: number;
  additionalHours: number;
  additionalHoursCostUsd: number;
  basePriceUsd: number;
  finalPriceUsd: number;
  currency: string;
  exchangeRate: number;
  finalPriceConverted: number;
};

export type TransferBooking = {
  id: string;
  fromLocationId: string;
  fromLocationName: string;
  toLocationId: string;
  toLocationName: string;
  adults: number;
  children: number;
  totalPersons: number;
  tripType: string;
  tripDate: string;
  tripTime: string;
  customerName: string;
  countryTransferId: number;
  countryTransferName: string;
  email: string;
  communicationMethod: number;
  phoneNumber: string;
  luggageCount: number;
  notes: string;
  vehicleTypeTransferId: string;
  vehicleName: string;
  vehicleFromPerson: number;
  vehicleToPerson: number;
  pricing: TransferBookingPricing;
  status: string;
  isCompleted: boolean;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string | null;
};

export type CreateTransferBookingValues = {
  fromLocationId: string;
  toLocationId: string;
  adults: number;
  children: number;
  tripType: number;
  tripDate: string;
  tripTime: string;
  customerName: string;
  countryTransferId: number;
  email: string;
  communicationMethod: number;
  phoneNumber: string;
  luggageCount: number;
  notes: string;
};

export type CreateTransferBookingOptions = {
  language?: TransferBookingLanguage;
  currency?: string;
};

export type CompleteTransferBookingValues = {
  bookingId: string;
  additionalHours: number;
  language?: TransferBookingLanguage;
};

export type UpdateTransferBookingStatusValues = {
  id: string;
  status: TransferBookingStatusValue;
};

export type TransferBookingListParams = {
  pageNumber?: number;
  pageSize?: number;
  language?: TransferBookingLanguage;
};

export type TransferBookingByStatusParams = TransferBookingListParams & {
  status: TransferBookingStatusValue;
};

export type TransferBookingByCustomerParams = TransferBookingListParams & {
  email: string;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
