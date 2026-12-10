import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { getApiUrl, getLanguageHeaders } from "@/src/shared/config/api";
import type { AppLocale } from "@/src/i18n/locales";

export type HeroImage = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  displayOrder: number;
  createdAt: string;
};

type HeroImagesResponse = {
  success: boolean;
  message: string;
  data: HeroImage[];
};

export function getHeroImageUrl(imageUrl: string) {
  if (!imageUrl) {
    return "";
  }

  if (/^https?:\/\//i.test(imageUrl)) {
    return imageUrl;
  }

  return getApiUrl(imageUrl);
}

export async function fetchHeroImages(locale: AppLocale): Promise<HeroImage[]> {
  const params = new URLSearchParams({
    PageNumber: "1",
    PageSize: "100",
  });

  const response = await fetch(getApiUrl(`/api/HeroImage/GetAll?${params}`), {
    headers: getLanguageHeaders(locale),
    next: { revalidate: 300 }, // Revalidate every 5 minutes
  });

  if (!response.ok) {
    throw new Error("Failed to fetch hero images");
  }

  const json: HeroImagesResponse = await response.json();

  if (!json.success) {
    throw new Error(json.message || "Failed to load hero images");
  }

  // Sort by display order and return
  return json.data
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((image) => ({
      ...image,
      imageUrl: getHeroImageUrl(image.imageUrl),
    }));
}

export function useHeroImagesQuery() {
  const locale = useLocale() as AppLocale;

  return useQuery({
    queryKey: ["hero-images", locale],
    queryFn: () => fetchHeroImages(locale),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
