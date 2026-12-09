"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createFaqQuestion,
  deleteFaqQuestion,
  getFaqQuestionById,
  getFaqQuestions,
  updateFaqQuestion,
} from "./api";
import type { FaqFormValues, FaqListParams } from "./types";
import { faqLanguages } from "./types";

const faqQueryKey = ["admin", "faq"] as const;

export function useFaqQuestionsQuery(params: FaqListParams) {
  return useQuery({
    queryKey: [...faqQueryKey, params],
    queryFn: () => getFaqQuestions(params),
  });
}

export function useFaqQuestionTranslationsQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...faqQueryKey, "translations", id],
    queryFn: async () => {
      const responses = await Promise.all(
        faqLanguages.map((language) => getFaqQuestionById(id as number, language)),
      );

      return faqLanguages.reduce(
        (translations, language, index) => ({
          text: {
            ...translations.text,
            [language]: responses[index].data.text,
          },
          answer: {
            ...translations.answer,
            [language]: responses[index].data.answer,
          },
        }),
        {
          text: {
            en: "",
            fr: "",
            ru: "",
            ro: "",
          },
          answer: {
            en: "",
            fr: "",
            ru: "",
            ro: "",
          },
        },
      );
    },
  });
}

export function useCreateFaqQuestionMutation() {
  return useAdminMutation(
    (values: FaqFormValues) => createFaqQuestion(values),
    {
      queryKey: faqQueryKey,
      successMessage: "FAQ question created.",
      errorMessage: "Unable to create FAQ question.",
    },
  );
}

export function useUpdateFaqQuestionMutation() {
  return useAdminMutation(
    (values: FaqFormValues) => updateFaqQuestion(values),
    {
      queryKey: faqQueryKey,
      successMessage: "FAQ question updated.",
      errorMessage: "Unable to update FAQ question.",
    },
  );
}

export function useDeleteFaqQuestionMutation() {
  return useAdminMutation((id: number) => deleteFaqQuestion(id), {
    queryKey: faqQueryKey,
    successMessage: "FAQ question deleted.",
    errorMessage: "Unable to delete FAQ question.",
  });
}
