"use client";

import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Loader2,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { type FormEvent, useState } from "react";

import { AdminDeletePopup } from "@/src/features/admin/shared/admin-delete-popup";
import { AdminDrawerFrame } from "@/src/features/admin/shared/admin-drawer-frame";
import { adminLanguageOptions } from "@/src/features/admin/shared/languages";
import {
  useCountryTransfersQuery,
  useCountryTransferTranslationsQuery,
  useCreateCountryTransferMutation,
  useDeleteCountryTransferMutation,
  useUpdateCountryTransferMutation,
} from "./hooks";
import type {
  CountryTransfer,
  CountryTransferLanguage,
  CountryTransferNames,
} from "./types";

const pageSizes = [10, 20, 50];

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminCountryTransfersPage() {
  const [language, setLanguage] = useState<CountryTransferLanguage>("en");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isCreating, setIsCreating] = useState(false);
  const [editingCountry, setEditingCountry] = useState<CountryTransfer | null>(
    null,
  );
  const [countryToDelete, setCountryToDelete] =
    useState<CountryTransfer | null>(null);

  const listQuery = useCountryTransfersQuery({
    language,
    pageNumber,
    pageSize,
  });
  const deleteMutation = useDeleteCountryTransferMutation();

  const countries = listQuery.data?.data ?? [];
  const hasNextPage = countries.length >= pageSize;
  const queryError = listQuery.error
    ? getErrorText(listQuery.error, "Unable to load country transfers.")
    : "";

  function handleDelete() {
    if (!countryToDelete) return;
    deleteMutation.mutate(countryToDelete.id, {
      onSuccess: () => setCountryToDelete(null),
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
            Transfer Countries
          </h1>
          <p className="mt-3 max-w-[680px] text-base leading-[1.7] text-[var(--color-muted)]">
            Manage country records and ISO/dialing codes for transfer bookings.
          </p>
        </div>

        <button
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] sm:w-fit"
          onClick={() => setIsCreating(true)}
          type="button"
        >
          <Plus size={18} />
          <span>Add country</span>
        </button>
      </div>

      <section className="flex flex-wrap items-center gap-3 rounded-lg border border-black/5 bg-white p-4 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <select
          aria-label="Language"
          className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none transition focus:border-[var(--color-ocean)]"
          onChange={(e) => {
            setPageNumber(1);
            setLanguage(e.target.value as CountryTransferLanguage);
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
            Country list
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
              <span>Loading countries</span>
            </div>
          </div>
        ) : null}

        {!queryError && !listQuery.isLoading && countries.length === 0 ? (
          <div className="grid min-h-[260px] place-items-center px-4 py-12 text-center">
            <div>
              <Globe className="mx-auto text-[var(--color-ocean)]" size={34} />
              <h2 className="mt-4 text-xl font-bold text-[var(--color-deep-ocean)]">
                No transfer countries found
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Add a country record to use in transfer bookings.
              </p>
            </div>
          </div>
        ) : null}

        {!queryError && countries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead className="border-b border-black/5 bg-[#f8faf9] text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Created</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {countries.map((country) => (
                  <tr key={country.id} className="hover:bg-[#f8faf9]/70">
                    <td className="px-4 py-3 font-semibold text-[var(--color-deep-ocean)]">
                      {country.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-[var(--color-ocean)]">
                      {country.code}
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--color-muted)]">
                      {country.createdAt
                        ? new Date(country.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingCountry(country)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-black/10 px-3 text-xs font-semibold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
                        >
                          <Pencil size={14} />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setCountryToDelete(country)}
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
        <CountryModal
          onClose={() => setIsCreating(false)}
          title="Add Transfer Country"
        />
      ) : null}

      {editingCountry ? (
        <CountryModal
          country={editingCountry}
          onClose={() => setEditingCountry(null)}
          title="Edit Transfer Country"
        />
      ) : null}

      {countryToDelete ? (
        <AdminDeletePopup
          title="Delete transfer country?"
          message={`Are you sure you want to delete "${countryToDelete.name}"?`}
          error={
            deleteMutation.error
              ? getErrorText(deleteMutation.error, "Unable to delete country.")
              : undefined
          }
          isPending={deleteMutation.isPending}
          onCancel={() => setCountryToDelete(null)}
          onConfirm={handleDelete}
        />
      ) : null}
    </div>
  );
}

function CountryModal({
  title,
  country,
  onClose,
}: {
  title: string;
  country?: CountryTransfer;
  onClose: () => void;
}) {
  const createMutation = useCreateCountryTransferMutation();
  const updateMutation = useUpdateCountryTransferMutation();
  const translationsQuery = useCountryTransferTranslationsQuery(
    country?.id ?? null,
  );

  const [draftNames, setDraftNames] = useState<CountryTransferNames | null>(
    null,
  );
  const [code, setCode] = useState(country?.code ?? "");

  const names: CountryTransferNames = draftNames ?? {
    en: translationsQuery.data?.en ?? country?.name ?? "",
    fr: translationsQuery.data?.fr ?? "",
    ru: translationsQuery.data?.ru ?? "",
    nl: "",
    de: "",
  };

  const isPending = createMutation.isPending || updateMutation.isPending;
  const mutationError = createMutation.error ?? updateMutation.error;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!names.en.trim() || !code.trim()) return;

    if (country) {
      updateMutation.mutate(
        { id: country.id, name: names, code },
        { onSuccess: onClose },
      );
    } else {
      createMutation.mutate({ name: names, code }, { onSuccess: onClose });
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
          <div>
            <label
              htmlFor="country-code"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              Code *
            </label>
            <input
              id="country-code"
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. EG or +20"
              className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none transition focus:border-[var(--color-ocean)]"
            />
          </div>

          {(["en", "fr", "ru", "nl", "de"] as const).map((lang) => (
            <div key={lang}>
              <label
                htmlFor={`country-name-${lang}`}
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
              >
                Name ({lang.toUpperCase()}) {lang === "en" ? "*" : ""}
              </label>
              <input
                id={`country-name-${lang}`}
                type="text"
                required={lang === "en"}
                value={names[lang] ?? ""}
                onChange={(e) =>
                  setDraftNames({ ...names, [lang]: e.target.value })
                }
                placeholder={`Enter country name in ${lang.toUpperCase()}`}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none transition focus:border-[var(--color-ocean)]"
              />
            </div>
          ))}

          {mutationError ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {getErrorText(mutationError, "Unable to save country.")}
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
              disabled={isPending || !names.en.trim() || !code.trim()}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-ocean)] px-5 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] disabled:opacity-50"
            >
              {isPending ? <Loader2 className="animate-spin" size={16} /> : null}
              <span>{country ? "Save changes" : "Create"}</span>
            </button>
          </div>
        </form>
      </div>
    </AdminDrawerFrame>
  );
}
