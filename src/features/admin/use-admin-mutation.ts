"use client";

import { useMutation, useQueryClient, type QueryKey } from "@tanstack/react-query";
import { toast } from "sonner";

interface AdminMutationOptions {
  queryKey: QueryKey;
  successMessage: string;
  successDescription?: string;
  errorMessage: string;
}

export function useAdminMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options: AdminMutationOptions,
) {
  const queryClient = useQueryClient();

  return useMutation<TData, Error, TVariables>({
    mutationFn,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: options.queryKey });
      toast.success(options.successMessage, {
        description: options.successDescription,
      });
    },
    onError: (error) => {
      toast.error(options.errorMessage, {
        description: error.message || "Please try again.",
      });
    },
  });
}
