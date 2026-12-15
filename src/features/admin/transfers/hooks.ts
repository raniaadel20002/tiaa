"use client";

import { useMutation } from "@tanstack/react-query";

import { matchTransfer, previewTransfer } from "./api";
import type {
  TransferMatchRequest,
  TransferPreviewRequest,
  TransferRequestOptions,
} from "./types";

export function useMatchTransferMutation() {
  return useMutation({
    mutationFn: ({
      body,
      options,
    }: {
      body: TransferMatchRequest;
      options?: TransferRequestOptions;
    }) => matchTransfer(body, options),
  });
}

export function usePreviewTransferMutation() {
  return useMutation({
    mutationFn: ({
      body,
      options,
    }: {
      body: TransferPreviewRequest;
      options?: TransferRequestOptions;
    }) => previewTransfer(body, options),
  });
}
