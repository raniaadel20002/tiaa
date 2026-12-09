"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createAdmin,
  deleteAdmin,
  getAdminById,
  getAdmins,
  updateAdmin,
} from "./api";
import type { AdminListParams, CreateAdminDTO, UpdateAdminDTO } from "./types";

const adminsQueryKey = ["admin", "admins"] as const;

export function useAdminsQuery(params: AdminListParams) {
  return useQuery({ queryKey: [...adminsQueryKey, params], queryFn: () => getAdmins(params) });
}

export function useAdminQuery(id: number | null) {
  return useQuery({ enabled: Boolean(id), queryKey: [...adminsQueryKey, "detail", id], queryFn: () => getAdminById(id as number) });
}

export function useCreateAdminMutation() {
  return useAdminMutation((values: CreateAdminDTO) => createAdmin(values), {
    queryKey: adminsQueryKey,
    successMessage: "Admin created.",
    errorMessage: "Unable to create admin.",
  });
}

export function useUpdateAdminMutation() {
  return useAdminMutation((values: UpdateAdminDTO) => updateAdmin(values), {
    queryKey: adminsQueryKey,
    successMessage: "Admin updated.",
    errorMessage: "Unable to update admin.",
  });
}

export function useDeleteAdminMutation() {
  return useAdminMutation((id: number) => deleteAdmin(id), {
    queryKey: adminsQueryKey,
    successMessage: "Admin deleted.",
    errorMessage: "Unable to delete admin.",
  });
}
