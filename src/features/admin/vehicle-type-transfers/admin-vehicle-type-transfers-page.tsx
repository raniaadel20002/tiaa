"use client";

import {
  Car,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { type FormEvent, useState } from "react";

import { AdminDeletePopup } from "@/src/features/admin/shared/admin-delete-popup";
import { AdminDrawerFrame } from "@/src/features/admin/shared/admin-drawer-frame";
import { adminLanguageOptions } from "@/src/features/admin/shared/languages";
import {
  useCreateVehicleTypeTransferMutation,
  useDeleteVehicleTypeTransferMutation,
  useMatchVehicleTypeTransferQuery,
  useUpdateVehicleTypeTransferMutation,
  useVehicleTypeTransfersQuery,
  useVehicleTypeTransferTranslationsQuery,
} from "./hooks";
import type {
  VehicleTypeTransfer,
  VehicleTypeTransferLanguage,
  VehicleTypeTransferNames,
} from "./types";

const pageSizes = [10, 20, 50];

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminVehicleTypeTransfersPage() {
  const [language, setLanguage] = useState<VehicleTypeTransferLanguage>("en");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [matchInput, setMatchInput] = useState("");
  const [matchPersons, setMatchPersons] = useState<number | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [editingVehicle, setEditingVehicle] =
    useState<VehicleTypeTransfer | null>(null);
  const [vehicleToDelete, setVehicleToDelete] =
    useState<VehicleTypeTransfer | null>(null);

  const listQuery = useVehicleTypeTransfersQuery({
    language,
    pageNumber,
    pageSize,
  });
  const matchQuery = useMatchVehicleTypeTransferQuery(matchPersons, language);
  const deleteMutation = useDeleteVehicleTypeTransferMutation();

  const vehicles = listQuery.data?.data ?? [];
  const hasNextPage = vehicles.length >= pageSize;
  const queryError = listQuery.error
    ? getErrorText(listQuery.error, "Unable to load vehicle types.")
    : "";

  function handleMatchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = Number(matchInput);
    if (!Number.isInteger(parsed) || parsed <= 0) return;
    setMatchPersons(parsed);
  }

  function handleDelete() {
    if (!vehicleToDelete) return;
    deleteMutation.mutate(vehicleToDelete.id, {
      onSuccess: () => setVehicleToDelete(null),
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
            Vehicle Types
          </h1>
          <p className="mt-3 max-w-[680px] text-base leading-[1.7] text-[var(--color-muted)]">
            Manage transfer vehicle capacities, extra-hour rates, and round-trip
            discounts.
          </p>
        </div>

        <button
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] sm:w-fit"
          onClick={() => setIsCreating(true)}
          type="button"
        >
          <Plus size={18} />
          <span>Add vehicle type</span>
        </button>
      </div>

      <section className="flex flex-col gap-3 rounded-lg border border-black/5 bg-white p-4 shadow-[0_12px_30px_rgba(0,69,96,0.08)] md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Language"
            className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none transition focus:border-[var(--color-ocean)]"
            onChange={(e) => {
              setPageNumber(1);
              setLanguage(e.target.value as VehicleTypeTransferLanguage);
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
        </div>

        <form onSubmit={handleMatchSubmit} className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            step={1}
            value={matchInput}
            onChange={(e) => setMatchInput(e.target.value)}
            placeholder="Match by persons..."
            className="h-11 w-44 rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
          />
          <button
            type="submit"
            className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[var(--color-ocean)] px-3.5 text-sm font-semibold text-[var(--color-ocean)] transition hover:bg-[var(--color-ocean)] hover:text-white"
          >
            <Search size={15} />
            Match
          </button>
          {matchPersons !== null ? (
            <button
              type="button"
              onClick={() => {
                setMatchPersons(null);
                setMatchInput("");
              }}
              className="inline-flex h-11 items-center rounded-lg border border-black/10 px-3 text-xs font-semibold text-[var(--color-muted)]"
            >
              Clear
            </button>
          ) : null}
        </form>
      </section>

      {matchPersons !== null ? (
        <section className="rounded-lg border border-[#8ED5D6] bg-[#f4fbfb] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-ocean)]">
            Match result for {matchPersons} person(s)
          </p>
          {matchQuery.isFetching ? (
            <p className="mt-2 flex items-center gap-2 text-sm text-[var(--color-muted)]">
              <Loader2 className="animate-spin" size={14} /> Searching...
            </p>
          ) : matchQuery.error ? (
            <p className="mt-2 text-sm text-red-700">
              {getErrorText(matchQuery.error, "No matching vehicle found.")}
            </p>
          ) : matchQuery.data?.data ? (
            <p className="mt-2 text-sm font-semibold text-[var(--color-deep-ocean)]">
              {matchQuery.data.data.name} ({matchQuery.data.data.fromPerson}–
              {matchQuery.data.data.toPerson} persons) · Extra hour: $
              {matchQuery.data.data.additionalHoursUsd} · Discount:{" "}
              {matchQuery.data.data.discountPercentage}%
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
          <p className="text-sm font-bold text-[var(--color-deep-ocean)]">
            Vehicle type list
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
              <span>Loading vehicle types</span>
            </div>
          </div>
        ) : null}

        {!queryError && !listQuery.isLoading && vehicles.length === 0 ? (
          <div className="grid min-h-[260px] place-items-center px-4 py-12 text-center">
            <div>
              <Car className="mx-auto text-[var(--color-ocean)]" size={34} />
              <h2 className="mt-4 text-xl font-bold text-[var(--color-deep-ocean)]">
                No vehicle types found
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Add a vehicle type to configure transfer capacities and pricing.
              </p>
            </div>
          </div>
        ) : null}

        {!queryError && vehicles.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="border-b border-black/5 bg-[#f8faf9] text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Capacity</th>
                  <th className="px-4 py-3">Extra Hour (USD)</th>
                  <th className="px-4 py-3">Discount (%)</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {vehicles.map((vehicle) => (
                  <tr key={vehicle.id} className="hover:bg-[#f8faf9]/70">
                    <td className="px-4 py-3 font-semibold text-[var(--color-deep-ocean)]">
                      {vehicle.name}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">
                      {vehicle.fromPerson} – {vehicle.toPerson} persons
                    </td>
                    <td className="px-4 py-3 font-medium text-[var(--color-deep-ocean)]">
                      ${vehicle.additionalHoursUsd}
                    </td>
                    <td className="px-4 py-3 font-medium text-[var(--color-deep-ocean)]">
                      {vehicle.discountPercentage}%
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingVehicle(vehicle)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-black/10 px-3 text-xs font-semibold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
                        >
                          <Pencil size={14} />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setVehicleToDelete(vehicle)}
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
        <VehicleTypeModal
          onClose={() => setIsCreating(false)}
          title="Add Vehicle Type"
        />
      ) : null}

      {editingVehicle ? (
        <VehicleTypeModal
          vehicle={editingVehicle}
          onClose={() => setEditingVehicle(null)}
          title="Edit Vehicle Type"
        />
      ) : null}

      {vehicleToDelete ? (
        <AdminDeletePopup
          title="Delete vehicle type?"
          message={`Are you sure you want to delete "${vehicleToDelete.name}"?`}
          error={
            deleteMutation.error
              ? getErrorText(
                deleteMutation.error,
                "Unable to delete vehicle type.",
              )
              : undefined
          }
          isPending={deleteMutation.isPending}
          onCancel={() => setVehicleToDelete(null)}
          onConfirm={handleDelete}
        />
      ) : null}
    </div>
  );
}

function VehicleTypeModal({
  title,
  vehicle,
  onClose,
}: {
  title: string;
  vehicle?: VehicleTypeTransfer;
  onClose: () => void;
}) {
  const createMutation = useCreateVehicleTypeTransferMutation();
  const updateMutation = useUpdateVehicleTypeTransferMutation();
  const translationsQuery = useVehicleTypeTransferTranslationsQuery(
    vehicle?.id ?? null,
  );

  const [draftNames, setDraftNames] = useState<VehicleTypeTransferNames | null>(
    null,
  );
  const [fromPerson, setFromPerson] = useState(
    String(vehicle?.fromPerson ?? 1),
  );
  const [toPerson, setToPerson] = useState(String(vehicle?.toPerson ?? 4));
  const [additionalHoursUsd, setAdditionalHoursUsd] = useState(
    String(vehicle?.additionalHoursUsd ?? 0),
  );
  const [discountPercentage, setDiscountPercentage] = useState(
    String(vehicle?.discountPercentage ?? 0),
  );

  const names: VehicleTypeTransferNames = draftNames ?? {
    en: translationsQuery.data?.en ?? vehicle?.name ?? "",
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

    const payload = {
      name: names,
      fromPerson: Number(fromPerson),
      toPerson: Number(toPerson),
      additionalHoursUsd: Number(additionalHoursUsd),
      discountPercentage: Number(discountPercentage),
    };

    if (vehicle) {
      updateMutation.mutate(
        { id: vehicle.id, ...payload },
        { onSuccess: onClose },
      );
    } else {
      createMutation.mutate(payload, { onSuccess: onClose });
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
      widthClassName="max-w-[560px]"
    >
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="vt-from-person"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
              >
                From Person *
              </label>
              <input
                id="vt-from-person"
                type="number"
                min={0}
                required
                value={fromPerson}
                onChange={(e) => setFromPerson(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
              />
            </div>

            <div>
              <label
                htmlFor="vt-to-person"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
              >
                To Person *
              </label>
              <input
                id="vt-to-person"
                type="number"
                min={0}
                required
                value={toPerson}
                onChange={(e) => setToPerson(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
              />
            </div>

            <div>
              <label
                htmlFor="vt-extra-hour"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
              >
                Additional Hours (USD)
              </label>
              <input
                id="vt-extra-hour"
                type="number"
                min={0}
                step="0.01"
                required
                value={additionalHoursUsd}
                onChange={(e) => setAdditionalHoursUsd(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
              />
            </div>

            <div>
              <label
                htmlFor="vt-discount"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
              >
                Discount (%)
              </label>
              <input
                id="vt-discount"
                type="number"
                min={0}
                max={100}
                step="0.01"
                required
                value={discountPercentage}
                onChange={(e) => setDiscountPercentage(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
              />
            </div>
          </div>

          {(["en", "fr", "ru", "nl", "de"] as const).map((lang) => (
            <div key={lang}>
              <label
                htmlFor={`vt-name-${lang}`}
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
              >
                Name ({lang.toUpperCase()}) {lang === "en" ? "*" : ""}
              </label>
              <input
                id={`vt-name-${lang}`}
                type="text"
                required={lang === "en"}
                value={names[lang] ?? ""}
                onChange={(e) =>
                  setDraftNames({ ...names, [lang]: e.target.value })
                }
                placeholder={`Enter vehicle name in ${lang.toUpperCase()}`}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
              />
            </div>
          ))}

          {mutationError ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {getErrorText(mutationError, "Unable to save vehicle type.")}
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
              <span>{vehicle ? "Save changes" : "Create"}</span>
            </button>
          </div>
        </form>
      </div>
    </AdminDrawerFrame>
  );
}
