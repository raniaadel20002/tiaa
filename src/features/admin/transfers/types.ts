import {
  adminContentLanguages,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";

export const transferLanguages = adminContentLanguages;

export type TransferLanguage = AdminContentLanguage;

export type TransferRequestOptions = {
  language?: TransferLanguage;
  currency?: string;
};

export type TransferMatchRequest = {
  fromLocationId: string;
  toLocationId: string;
  adults: number;
  children: number;
  tripType: number;
};

export type TransferMatchResult = {
  vehicleTypeTransferId: string;
  vehicleName: string;
  fromPerson: number;
  toPerson: number;
  totalPersons: number;
  fromId: string;
  fromLocation: string;
  toId: string;
  toLocation: string;
  tripType: string;
  outboundPrice: number;
  returnPrice: number;
  currency: string;
};

export type TransferPreviewRequest = TransferMatchRequest & {
  additionalHours: number;
};

export type TransferPricing = {
  outboundPrice: number;
  returnPrice: number;
  combinedPrice: number;
  discountPercentage: number;
  discountAmount: number;
  additionalHours: number;
  additionalHoursCost: number;
  finalPrice: number;
  currency: string;
};

export type TransferPreviewResult = {
  vehicleTypeTransferId: string;
  vehicleName: string;
  fromPerson: number;
  toPerson: number;
  totalPersons: number;
  tripType: string;
  pricing: TransferPricing;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
