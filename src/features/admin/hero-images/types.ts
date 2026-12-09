import type { AdminContentLanguage } from "@/src/features/admin/shared/languages";

export type HeroImage = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  displayOrder: number;
  createdAt: string;
};

export type LocalizedHeroText = Record<AdminContentLanguage, string>;

export type HeroImageTranslations = {
  title: LocalizedHeroText;
  description: LocalizedHeroText;
};

export type HeroImageFormValues = {
  title: LocalizedHeroText;
  description: LocalizedHeroText;
  displayOrder: number;
};

export type CreateHeroImageValues = HeroImageFormValues & {
  imageFile: File;
};

export type UpdateHeroImageValues = HeroImageFormValues & {
  id: string;
  imageFile?: File;
};

export type HeroImageOrder = {
  imageId: string;
  record: number;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
