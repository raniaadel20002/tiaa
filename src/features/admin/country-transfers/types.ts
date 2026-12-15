import {
  adminContentLanguages,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";

export const countryTransferLanguages = adminContentLanguages;

export type CountryTransferLanguage = AdminContentLanguage;

export type CountryTransfer = {
  id: number;
  name: string;
  code: string;
  createdAt: string;
};

export type CountryTransferNames = {
  en: string;
  fr: string;
  ru: string;
  nl?: string;
  de?: string;
};

export type CreateCountryTransferValues = {
  name: CountryTransferNames | string;
  code: string;
};

export type UpdateCountryTransferValues = CreateCountryTransferValues & {
  id: number;
};

export type CountryTransferListParams = {
  pageNumber?: number;
  pageSize?: number;
  language?: CountryTransferLanguage;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
