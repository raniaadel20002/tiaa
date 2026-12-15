import {
  adminContentLanguages,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";

export const transferToLocationLanguages = adminContentLanguages;

export type TransferToLocationLanguage = AdminContentLanguage;

export type TransferToLocation = {
  id: string;
  name: string;
};

export type TransferToLocationNames = {
  en: string;
  fr: string;
  ru: string;
  nl?: string;
  de?: string;
};

export type CreateTransferToLocationValues = {
  name: TransferToLocationNames | string;
};

export type UpdateTransferToLocationValues = {
  id: string;
  name: TransferToLocationNames | string;
};

export type TransferToLocationListParams = {
  pageNumber?: number;
  pageSize?: number;
  language?: TransferToLocationLanguage;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
