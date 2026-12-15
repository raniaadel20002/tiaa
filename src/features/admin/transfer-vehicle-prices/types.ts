import {
  adminContentLanguages,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";

export const transferVehiclePriceLanguages = adminContentLanguages;

export type TransferVehiclePriceLanguage = AdminContentLanguage;

export type TransferVehiclePrice = {
  id: string;
  vehicleTypeTransferId: string;
  vehicleName: string;
  fromId: string;
  fromLocation: string;
  toId: string;
  toLocation: string;
  priceUsd: number;
};

export type CreateTransferVehiclePriceValues = {
  vehicleTypeTransferId: string;
  fromId: string;
  toId: string;
  priceUsd: number;
};

export type UpdateTransferVehiclePriceValues =
  CreateTransferVehiclePriceValues & {
    id: string;
  };

export type TransferVehiclePriceListParams = {
  pageNumber?: number;
  pageSize?: number;
  language?: TransferVehiclePriceLanguage;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
