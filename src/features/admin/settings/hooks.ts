"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  getSettingById,
  getSettings,
  updateSetting,
} from "./api";
import type { UpdateSettingValues } from "./types";

const settingsQueryKey = ["admin", "settings"] as const;

export function useSettingsQuery() {
  return useQuery({
    queryKey: settingsQueryKey,
    queryFn: getSettings,
  });
}

export function useSettingQuery(id: string | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...settingsQueryKey, "id", id],
    queryFn: () => {
      if (!id) {
        throw new Error("A setting ID is required.");
      }

      return getSettingById(id);
    },
  });
}

export function useUpdateSettingMutation() {
  return useAdminMutation(
    (values: UpdateSettingValues) => updateSetting(values),
    {
      queryKey: settingsQueryKey,
      successMessage: "Setting updated.",
      errorMessage: "Unable to update setting.",
    },
  );
}
