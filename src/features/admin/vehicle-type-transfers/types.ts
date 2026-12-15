import {
  adminContentLanguages,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";

export const vehicleTypeTransferLanguages = adminContentLanguages;

export type VehicleTypeTransferLanguage = AdminContentLanguage;

export type VehicleTypeTransfer = {
  id: string;
  name: string;
  fromPerson: number;
  toPerson: number;
  additionalHoursUsd: number;
  discountPercentage: number;
};

export type VehicleTypeTransferNames = {
  en: string;
  fr: string;
  ru: string;
  nl?: string;
  de?: string;
};

export type CreateVehicleTypeTransferValues = {
  name: VehicleTypeTransferNames | string;
  fromPerson: number;
  toPerson: number;
  additionalHoursUsd: number;
  discountPercentage: number;
};

export type UpdateVehicleTypeTransferValues = CreateVehicleTypeTransferValues & {
  id: string;
};

export type VehicleTypeTransferListParams = {
  pageNumber?: number;
  pageSize?: number;
  language?: VehicleTypeTransferLanguage;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
