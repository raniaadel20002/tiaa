"use client";

import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { type FormEvent, useState } from "react";

import { AdminDeletePopup } from "@/src/features/admin/shared/admin-delete-popup";
import { AdminDrawerFrame } from "@/src/features/admin/shared/admin-drawer-frame";
import { adminLanguageOptions } from "@/src/features/admin/shared/languages";
import {
  useCreateTransferFromLocationMutation,
  useDeleteTransferFromLocationMutation,
  useTransferFromLocationsQuery,
  useTransferFromLocationTranslationsQuery,
  useUpdateTransferFromLocationMutation,
} from "./hooks";
import type {
  TransferFromLocation,
  TransferFromLocationLanguage,
  TransferFromLocationNames,
} from "./types";

const pageSizes = [10, 20, 50];

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminTransferFromLocationsPage() {
  const [language, setLanguage] = useState<TransferFromLocationLanguage>("en");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isCreating, setIsCreating] = useState(false);
  const [editingLocation, setEditingLocation] =
    useState<TransferFromLocation | null>(null);
  const [locationToDelete, setLocationToDelete] =
    useState<TransferFromLocation | null>(null);

  const listQuery = useTransferFromLocationsQuery({
    language,
    pageNumber,
    pageSize,
  });
  const deleteMutation = useDeleteTransferFromLocationMutation();

  const locations = listQuery.data?.data ?? [];
  const hasNextPage = locations.length >= pageSize;
  const queryError = listQuery.error
    ? getErrorText(listQuery.error, "Unable to load transfer locations.")
    : "";

  function handleDelete() {
    if (!locationToDelete) return;
    deleteMutation.mutate(locationToDelete.id, {
      onSuccess: () => setLocationToDelete(null),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-ocean)]">
            Transfers
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--color-deep-ocean)] sm:text-4xl">
            From Locations
          </h1>
          <p className="mt-3 max-w-[680px] text-base leading-[1.7] text-[var(--color-muted)]">
            Manage pickup locations used for transfer routes and pricing.
          </p>
        </div>

        <button
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] sm:w-fit"
          onClick={() => setIsCreating(true)}
          type="button"
        >
          <Plus size={18} />
          <span>Add pickup location</span>
        </button>
      </div>

      <section className="flex flex-wrap items-center gap-3 rounded-lg border border-black/5 bg-white p-4 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <select
          aria-label="Language"
          className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none transition focus:border-[var(--color-ocean)]"
          onChange={(e) => {
            setPageNumber(1);
            setLanguage(e.target.value as TransferFromLocationLanguage);
          }}
          value={language}
        >
          {adminLanguageOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label} ({opt.displayCode})
            </option>
          ))}
        </select>

        <select
          aria-label="Page size"
          className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none transition focus:border-[var(--color-ocean)]"
          onChange={(e) => {
            setPageNumber(1);
            setPageSize(Number(e.target.value));
          }}
          value={pageSize}
        >
          {pageSizes.map((size) => (
            <option key={size} value={size}>
              {size} per page
            </option>
          ))}
        </select>
      </section>

      <section className="overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
          <p className="text-sm font-bold text-[var(--color-deep-ocean)]">
            Pickup location list
          </p>
          {listQuery.isFetching ? (
            <span className="flex items-center gap-2 text-xs font-semibold text-[var(--color-muted)]">
              <Loader2 className="animate-spin" size={15} />
              Updating
            </span>
          ) : null}
        </div>

        {queryError ? (
          <div className="p-4">
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {queryError}
            </p>
          </div>
        ) : null}

        {!queryError && listQuery.isLoading ? (
          <div className="grid min-h-[260px] place-items-center text-[var(--color-deep-ocean)]">
            <div className="flex items-center gap-3 text-sm font-semibold">
              <Loader2 className="animate-spin" size={20} />
              <span>Loading pickup locations</span>
            </div>
          </div>
        ) : null}

        {!queryError && !listQuery.isLoading && locations.length === 0 ? (
          <div className="grid min-h-[260px] place-items-center px-4 py-12 text-center">
            <div>
              <MapPin className="mx-auto text-[var(--color-ocean)]" size={34} />
              <h2 className="mt-4 text-xl font-bold text-[var(--color-deep-ocean)]">
                No pickup locations found
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Add a pickup location to configure transfer routes.
              </p>
            </div>
          </div>
        ) : null}

        {!queryError && locations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead className="border-b border-black/5 bg-[#f8faf9] text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {locations.map((loc) => (
                  <tr key={loc.id} className="hover:bg-[#f8faf9]/70">
                    <td className="px-4 py-3 font-semibold text-[var(--color-deep-ocean)]">
                      {loc.name}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingLocation(loc)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-black/10 px-3 text-xs font-semibold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
                        >
                          <Pencil size={14} />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setLocationToDelete(loc)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-200 px-3 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        <div className="flex items-center justify-between border-t border-black/5 px-4 py-3 text-sm">
          <span className="font-medium text-[var(--color-muted)]">
            Page {pageNumber}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pageNumber <= 1 || listQuery.isFetching}
              onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-black/10 px-3 font-semibold text-[var(--color-deep-ocean)] disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Prev
            </button>
            <button
              type="button"
              disabled={!hasNextPage || listQuery.isFetching}
              onClick={() => setPageNumber((p) => p + 1)}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-black/10 px-3 font-semibold text-[var(--color-deep-ocean)] disabled:opacity-40"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {isCreating ? (
        <FromLocationModal
          onClose={() => setIsCreating(false)}
          title="Add Pickup Location"
        />
      ) : null}

      {editingLocation ? (
        <FromLocationModal
          location={editingLocation}
          onClose={() => setEditingLocation(null)}
          title="Edit Pickup Location"
        />
      ) : null}

      {locationToDelete ? (
        <AdminDeletePopup
          title="Delete pickup location?"
          message={`Are you sure you want to delete "${locationToDelete.name}"?`}
          error={
            deleteMutation.error
              ? getErrorText(deleteMutation.error, "Unable to delete location.")
              : undefined
          }
          isPending={deleteMutation.isPending}
          onCancel={() => setLocationToDelete(null)}
          onConfirm={handleDelete}
        />
      ) : null}
    </div>
  );
}

function FromLocationModal({
  title,
  location,
  onClose,
}: {
  title: string;
  location?: TransferFromLocation;
  onClose: () => void;
}) {
  const createMutation = useCreateTransferFromLocationMutation();
  const updateMutation = useUpdateTransferFromLocationMutation();
  const translationsQuery = useTransferFromLocationTranslationsQuery(
    location?.id ?? null,
  );

  const [draftNames, setDraftNames] =
    useState<TransferFromLocationNames | null>(null);

  const names: TransferFromLocationNames = draftNames ?? {
    en: translationsQuery.data?.en ?? location?.name ?? "",
    fr: translationsQuery.data?.fr ?? "",
    ru: translationsQuery.data?.ru ?? "",
    nl: "",
    de: "",
  };

  const isPending = createMutation.isPending || updateMutation.isPending;
  const mutationError = createMutation.error ?? updateMutation.error;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!names.en.trim()) return;

    if (location) {
      updateMutation.mutate(
        { id: location.id, name: names },
        { onSuccess: onClose },
      );
    } else {
      createMutation.mutate({ name: names }, { onSuccess: onClose });
    }
  }

  return (
    <AdminDrawerFrame
      closeOnBackdropClick={false}
      eyebrow="Transfers"
      onClose={() => {
        if (!isPending) onClose();
      }}
      title={title}
      widthClassName="max-w-[520px]"
    >
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {(["en", "fr", "ru", "nl", "de"] as const).map((lang) => (
            <div key={lang}>
              <label
                htmlFor={`from-loc-${lang}`}
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
              >
                Name ({lang.toUpperCase()}) {lang === "en" ? "*" : ""}
              </label>
              <input
                id={`from-loc-${lang}`}
                type="text"
                required={lang === "en"}
                value={names[lang] ?? ""}
                onChange={(e) =>
                  setDraftNames({ ...names, [lang]: e.target.value })
                }
                placeholder={`Enter name in ${lang.toUpperCase()}`}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none transition focus:border-[var(--color-ocean)]"
              />
            </div>
          ))}

          {mutationError ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {getErrorText(mutationError, "Unable to save location.")}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              disabled={isPending}
              onClick={onClose}
              className="h-10 rounded-lg border border-black/10 px-4 text-sm font-semibold text-[var(--color-deep-ocean)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending || !names.en.trim()}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-ocean)] px-5 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] disabled:opacity-50"
            >
              {isPending ? <Loader2 className="animate-spin" size={16} /> : null}
              <span>{location ? "Save changes" : "Create"}</span>
            </button>
          </div>
        </form>
      </div>
    </AdminDrawerFrame>
  );
}
