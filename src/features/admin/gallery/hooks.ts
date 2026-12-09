"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  addGalleryImage,
  deleteGalleryImage,
  getGalleryImageById,
  getGalleryImages,
} from "./api";
import type { AddGalleryImageValues } from "./types";

const galleryQueryKey = ["admin", "gallery"] as const;

export function useGalleryImagesQuery() {
  return useQuery({
    queryKey: galleryQueryKey,
    queryFn: () => getGalleryImages(),
  });
}

export function useGalleryImageQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...galleryQueryKey, "detail", id],
    queryFn: () => getGalleryImageById(id as number),
  });
}

export function useAddGalleryImageMutation() {
  return useAdminMutation(
    (values: AddGalleryImageValues) => addGalleryImage(values),
    {
      queryKey: galleryQueryKey,
      successMessage: "Gallery image added.",
      errorMessage: "Unable to add gallery image.",
    },
  );
}

export function useDeleteGalleryImageMutation() {
  return useAdminMutation((id: number) => deleteGalleryImage(id), {
    queryKey: galleryQueryKey,
    successMessage: "Gallery image deleted.",
    errorMessage: "Unable to delete gallery image.",
  });
}
