"use client";

import { useEffect } from "react";
import { AlertTriangle, Loader2, Trash2, X } from "lucide-react";

type AdminDeletePopupProps = {
  title: string;
  message: string;
  error?: string;
  isPending?: boolean;
  confirmLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function AdminDeletePopup({
  title,
  message,
  error,
  isPending = false,
  confirmLabel = "Delete",
  onCancel,
  onConfirm,
}: AdminDeletePopupProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isPending) {
        event.preventDefault();
        onCancel();
      } else if (event.key === "Enter" && !isPending) {
        event.preventDefault();
        onConfirm();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPending, onCancel, onConfirm]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px]"
      onClick={(event) => {
        if (event.target === event.currentTarget && !isPending) {
          onCancel();
        }
      }}
    >
      <section
        aria-modal="true"
        role="alertdialog"
        className="w-full max-w-[440px] rounded-2xl border border-[#dfe9e6] bg-white p-6 shadow-2xl"
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!isPending) {
              onConfirm();
            }
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-full bg-red-100 text-red-600">
                <AlertTriangle size={20} />
              </div>
              <div>
                <h2 className="font-heading text-lg font-bold text-[#123739]">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#607476]">
                  {message}
                </p>
              </div>
            </div>

            <button
              aria-label="Close"
              className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#dfe9e6] text-[#607476] transition hover:bg-black/5 hover:text-[#123739]"
              disabled={isPending}
              onClick={onCancel}
              type="button"
            >
              <X size={16} />
            </button>
          </div>

          {error ? (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              className="h-10 rounded-lg border border-[#dfe9e6] px-4 text-sm font-bold text-[#123739] transition hover:border-[#075c61] disabled:opacity-60"
              disabled={isPending}
              onClick={onCancel}
              type="button"
            >
              Cancel
            </button>
            <button
              autoFocus
              className="flex h-10 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isPending}
              type="submit"
            >
              {isPending ? (
                <Loader2 className="animate-spin" size={16} />
              ) : (
                <Trash2 size={16} />
              )}
              <span>{confirmLabel}</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
