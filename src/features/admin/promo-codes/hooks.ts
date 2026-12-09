"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createPromoCode,
  getPromoCodes,
  getRelatedTripPromoCodes,
  getNonRelatedTripPromoCodes,
} from "./api";
import type { PromoCodeFormValues, PromoCodeListParams } from "./types";

const promoCodesQueryKey = ["admin", "promo-codes"] as const;

export function usePromoCodesQuery(params: PromoCodeListParams) {
  return useQuery({
    queryKey: [...promoCodesQueryKey, "all", params],
    queryFn: () => getPromoCodes(params),
  });
}

export function useRelatedTripPromoCodesQuery(params: PromoCodeListParams) {
  return useQuery({
    queryKey: [...promoCodesQueryKey, "related", params],
    queryFn: () => getRelatedTripPromoCodes(params),
  });
}

export function useNonRelatedTripPromoCodesQuery(params: PromoCodeListParams) {
  return useQuery({
    queryKey: [...promoCodesQueryKey, "nonrelated", params],
    queryFn: () => getNonRelatedTripPromoCodes(params),
  });
}

export function useCreatePromoCodeMutation() {
  return useAdminMutation(
    (values: PromoCodeFormValues) => createPromoCode(values),
    {
      queryKey: promoCodesQueryKey,
      successMessage: "Promo code created.",
      errorMessage: "Unable to create promo code.",
    },
  );
}
