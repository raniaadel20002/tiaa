import { cache } from "react";

import siteSettingsCatalog from "@/site-settings.keys.json";
import { getApiUrl } from "@/src/shared/config/api";

const PAGE_SIZE = 100;
const MAX_PAGES = 20;

export type PublicSiteSettingsResult =
  | { status: "available"; settings: Readonly<Record<string, string>> }
  | { status: "unavailable"; settings: null; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getErrorMessage(body: unknown, fallback: string) {
  if (isRecord(body)) {
    const detail = body.detail ?? body.message ?? body.title;

    if (typeof detail === "string" && detail.trim()) {
      return detail;
    }
  }

  return fallback;
}

async function fetchSettingsEndpoint(path: string) {
  const response = await fetch(getApiUrl(path), {
    headers: {
      Accept: "application/json, text/plain, */*",
    },
    cache: "no-store",
  });
  const text = await response.text();
  let body: unknown;

  try {
    body = text ? (JSON.parse(text) as unknown) : null;
  } catch {
    throw new Error("Public settings endpoint returned invalid JSON.");
  }

  return { response, body };
}

async function requestPublicSiteSettings() {
  let { response, body } = await fetchSettingsEndpoint("/api/Settings/GetPublic");

  const entries: unknown[] = [];

  if (response.status === 404) {
    for (let pageNumber = 1; pageNumber <= MAX_PAGES; pageNumber += 1) {
      ({ response, body } = await fetchSettingsEndpoint(
        `/api/Settings/GetAll?PageNumber=${pageNumber}&PageSize=${PAGE_SIZE}`,
      ));

      if (!response.ok) {
        throw new Error(
          getErrorMessage(body, "Unable to load public site settings."),
        );
      }

      if (
        !isRecord(body) ||
        body.success !== true ||
        !Array.isArray(body.data)
      ) {
        throw new Error("Public settings response has an invalid shape.");
      }

      entries.push(...body.data);

      if (body.data.length < PAGE_SIZE) {
        break;
      }
    }
  } else {
    if (!response.ok) {
      throw new Error(
        getErrorMessage(body, "Unable to load public site settings."),
      );
    }

    if (
      !isRecord(body) ||
      body.success !== true ||
      !Array.isArray(body.data)
    ) {
      throw new Error("Public settings response has an invalid shape.");
    }

    entries.push(...body.data);
  }

  const allowedKeys = new Set(
    siteSettingsCatalog.map((setting) => setting.key),
  );
  const settings: Record<string, string> = {};

  for (const setting of entries) {
    if (
      !isRecord(setting) ||
      typeof setting.key !== "string" ||
      typeof setting.value !== "string"
    ) {
      throw new Error("Public settings response contains an invalid entry.");
    }

    if (!allowedKeys.has(setting.key)) {
      continue;
    }

    if (Object.prototype.hasOwnProperty.call(settings, setting.key)) {
      throw new Error(
        `Public settings response contains duplicate key "${setting.key}".`,
      );
    }

    settings[setting.key] = setting.value;
  }

  return settings;
}

export const loadPublicSiteSettings = cache(
  async (): Promise<PublicSiteSettingsResult> => {
    try {
      return {
        status: "available",
        settings: await requestPublicSiteSettings(),
      };
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to load public site settings.";
      console.warn("Public site settings are unavailable:", message);

      return {
        status: "unavailable",
        settings: null,
        error: message,
      };
    }
  },
);
