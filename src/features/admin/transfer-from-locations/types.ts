import {
  adminContentLanguages,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";

export const transferFromLocationLanguages = adminContentLanguages;

export type TransferFromLocationLanguage = AdminContentLanguage;

export type TransferFromLocation = {
  id: string;
  name: string;
};

export type TransferFromLocationNames = {
  en: string;
  fr: string;
  ru: string;
  nl?: string;
  de?: string;
};

export type CreateTransferFromLocationValues = {
  name: TransferFromLocationNames | string;
};

export type UpdateTransferFromLocationValues = {
  id: string;
  name: TransferFromLocationNames | string;
};

export type TransferFromLocationListParams = {
  pageNumber?: number;
  pageSize?: number;
  language?: TransferFromLocationLanguage;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
