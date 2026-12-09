import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type {
  AdminSetting,
  ApiResponse,
  UpdateSettingValues,
} from "./types";

const PAGE_SIZE = 100;
const MAX_PAGES = 100;

const jsonHeaders = {
  Accept: "application/json, text/plain, */*",
};

async function getSettingsPage(pageNumber: number) {
  const searchParams = new URLSearchParams({
    PageNumber: String(pageNumber),
    PageSize: String(PAGE_SIZE),
  });
  const response = await adminFetch(
    `/api/Settings/GetAll?${searchParams.toString()}`,
    { headers: jsonHeaders },
  );

  return parseApiResponse<ApiResponse<AdminSetting[]>>(
    response,
    "Unable to load settings.",
  );
}

export async function getSettings() {
  const settings: AdminSetting[] = [];
  const seenIds = new Set<string>();

  for (let pageNumber = 1; pageNumber <= MAX_PAGES; pageNumber += 1) {
    const response = await getSettingsPage(pageNumber);

    if (!Array.isArray(response.data)) {
      throw new Error("Settings list response did not contain a settings array.");
    }

    if (response.data.some((setting) => seenIds.has(setting.id))) {
      throw new Error("Settings pagination returned a duplicate page.");
    }

    response.data.forEach((setting) => {
      seenIds.add(setting.id);
      settings.push(setting);
    });

    if (response.data.length === 0) {
      return { ...response, data: settings };
    }
  }

  throw new Error("Unable to load all settings: page limit exceeded.");
}

export async function getSettingById(id: string) {
  const response = await adminFetch(
    `/api/Settings/GetById/${encodeURIComponent(id)}`,
    { headers: jsonHeaders },
  );

  return parseApiResponse<ApiResponse<AdminSetting>>(
    response,
    "Unable to load setting.",
  );
}

export async function updateSetting(values: UpdateSettingValues) {
  const response = await adminFetch("/api/Settings/Update", {
    method: "PUT",
    headers: {
      ...jsonHeaders,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
  });

  return parseApiResponse<ApiResponse<AdminSetting>>(
    response,
    "Unable to update setting.",
  );
}
