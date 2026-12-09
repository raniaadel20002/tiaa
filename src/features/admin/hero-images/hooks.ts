"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createHeroImage,
  deleteHeroImage,
  getHeroImageTranslations,
  getHeroImages,
  reorderHeroImages,
  updateHeroImage,
} from "./api";
import type {
  CreateHeroImageValues,
  HeroImageOrder,
  UpdateHeroImageValues,
} from "./types";

const heroImagesQueryKey = ["admin", "hero-images"] as const;

export function useHeroImagesQuery() {
  return useQuery({
    queryKey: heroImagesQueryKey,
    queryFn: getHeroImages,
  });
}

export function useHeroImageTranslationsQuery(id: string | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...heroImagesQueryKey, "translations", id],
    queryFn: () => getHeroImageTranslations(id as string),
  });
}

export function useCreateHeroImageMutation() {
  return useAdminMutation(
    (values: CreateHeroImageValues) => createHeroImage(values),
    {
      queryKey: heroImagesQueryKey,
      successMessage: "Hero image created.",
      errorMessage: "Unable to create hero image.",
    },
  );
}

export function useUpdateHeroImageMutation() {
  return useAdminMutation(
    (values: UpdateHeroImageValues) => updateHeroImage(values),
    {
      queryKey: heroImagesQueryKey,
      successMessage: "Hero image updated.",
      errorMessage: "Unable to update hero image.",
    },
  );
}

export function useDeleteHeroImageMutation() {
  return useAdminMutation((id: string) => deleteHeroImage(id), {
    queryKey: heroImagesQueryKey,
    successMessage: "Hero image deleted.",
    errorMessage: "Unable to delete hero image.",
  });
}

export function useReorderHeroImagesMutation() {
  return useAdminMutation(
    (imageOrders: HeroImageOrder[]) => reorderHeroImages(imageOrders),
    {
      queryKey: heroImagesQueryKey,
      successMessage: "Hero image order updated.",
      errorMessage: "Unable to reorder hero images.",
    },
  );
}
