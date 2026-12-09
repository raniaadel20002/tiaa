import { adminContentLanguages } from "@/src/features/admin/shared/languages";
import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";
import { getApiUrl } from "@/src/shared/config/api";

import type {
  ApiResponse,
  CreateHeroImageValues,
  HeroImage,
  HeroImageOrder,
  HeroImageTranslations,
  UpdateHeroImageValues,
} from "./types";

const HERO_IMAGE_PAGE_SIZE = 100;

function getJsonHeaders(language = "en") {
  return {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": language,
  };
}

function getHeroImageFormData(
  values: CreateHeroImageValues | UpdateHeroImageValues,
) {
  const formData = new FormData();

  if ("id" in values) {
    formData.append("Id", values.id);
  }

  for (const language of adminContentLanguages) {
    const suffix = `${language[0].toUpperCase()}${language.slice(1)}`;
    formData.append(`Title.${suffix}`, values.title[language]);
    formData.append(
      `Description.${suffix}`,
      values.description[language],
    );
  }
  formData.append("Title.Ro", values.title.en);
  formData.append("Description.Ro", values.description.en);

  formData.append("DisplayOrder", String(values.displayOrder));

  if (values.imageFile) {
    formData.append("ImageFile", values.imageFile);
  }

  return formData;
}

export function getHeroImageUrl(imageUrl: string) {
  if (!imageUrl) {
    return "";
  }

  if (/^https?:\/\//i.test(imageUrl)) {
    return imageUrl;
  }

  return getApiUrl(imageUrl);
}

async function getHeroImagePage(pageNumber: number, language: string) {
  const searchParams = new URLSearchParams({
    PageNumber: String(pageNumber),
    PageSize: String(HERO_IMAGE_PAGE_SIZE),
  });
  const response = await adminFetch(
    `/api/HeroImage/GetAll?${searchParams.toString()}`,
    { headers: getJsonHeaders(language) },
  );

  return parseApiResponse<ApiResponse<HeroImage[]>>(
    response,
    "Unable to load hero images.",
  );
}

export async function getHeroImages() {
  const images: HeroImage[] = [];
  const seenIds = new Set<string>();

  for (let pageNumber = 1; pageNumber <= 100; pageNumber += 1) {
    const response = await getHeroImagePage(pageNumber, "en");
    const page = response.data;

    if (!Array.isArray(page)) {
      throw new Error("Hero image list response did not contain an image array.");
    }

    if (page.some((image) => seenIds.has(image.id))) {
      throw new Error("Hero image pagination returned a duplicate page.");
    }

    page.forEach((image) => {
      seenIds.add(image.id);
      images.push(image);
    });

    if (page.length === 0) {
      return { ...response, data: images };
    }
  }

  throw new Error("Unable to load all hero images: page limit exceeded.");
}

export async function getHeroImageById(id: string, language: string) {
  const response = await adminFetch(
    `/api/HeroImage/GetById/${encodeURIComponent(id)}`,
    { headers: getJsonHeaders(language) },
  );

  return parseApiResponse<ApiResponse<HeroImage>>(
    response,
    "Unable to load hero image.",
  );
}

export async function getHeroImageTranslations(
  id: string,
): Promise<{ heroImage: HeroImage; translations: HeroImageTranslations }> {
  const responses = await Promise.all(
    adminContentLanguages.map((language) => getHeroImageById(id, language)),
  );
  const firstResponse = responses[0];

  return {
    heroImage: firstResponse.data,
    translations: {
      title: adminContentLanguages.reduce(
        (translations, language, index) => ({
          ...translations,
          [language]: responses[index].data.title ?? "",
        }),
        { en: "", fr: "", ru: "", ro: "" },
      ),
      description: adminContentLanguages.reduce(
        (translations, language, index) => ({
          ...translations,
          [language]: responses[index].data.description ?? "",
        }),
        { en: "", fr: "", ru: "", ro: "" },
      ),
    },
  };
}

export async function createHeroImage(values: CreateHeroImageValues) {
  const response = await adminFetch("/api/HeroImage/Create", {
    method: "POST",
    headers: getJsonHeaders(),
    body: getHeroImageFormData(values),
  });

  return parseApiResponse<ApiResponse<HeroImage>>(
    response,
    "Unable to create hero image.",
  );
}

export async function updateHeroImage(values: UpdateHeroImageValues) {
  const response = await adminFetch("/api/HeroImage/Update", {
    method: "PUT",
    headers: getJsonHeaders(),
    body: getHeroImageFormData(values),
  });

  return parseApiResponse<ApiResponse<HeroImage>>(
    response,
    "Unable to update hero image.",
  );
}

export async function reorderHeroImages(imageOrders: HeroImageOrder[]) {
  const response = await adminFetch("/api/HeroImage/Reorder", {
    method: "PUT",
    headers: {
      ...getJsonHeaders(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ imageOrders }),
  });

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to reorder hero images.",
  );
}

export async function deleteHeroImage(id: string) {
  const response = await adminFetch(
    `/api/HeroImage/Delete/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: getJsonHeaders(),
    },
  );

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to delete hero image.",
  );
}
