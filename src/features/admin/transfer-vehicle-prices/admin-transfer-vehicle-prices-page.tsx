"use client";

import {
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Loader2,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { type FormEvent, useState } from "react";

import { AdminDeletePopup } from "@/src/features/admin/shared/admin-delete-popup";
import { AdminDrawerFrame } from "@/src/features/admin/shared/admin-drawer-frame";
import { adminLanguageOptions } from "@/src/features/admin/shared/languages";
import { useTransferFromLocationsQuery } from "@/src/features/admin/transfer-from-locations/hooks";
import { useTransferToLocationsQuery } from "@/src/features/admin/transfer-to-locations/hooks";
import { useVehicleTypeTransfersQuery } from "@/src/features/admin/vehicle-type-transfers/hooks";
import {
  useCreateTransferVehiclePriceMutation,
  useDeleteTransferVehiclePriceMutation,
  useTransferVehiclePricesQuery,
  useUpdateTransferVehiclePriceMutation,
} from "./hooks";
import type {
  TransferVehiclePrice,
  TransferVehiclePriceLanguage,
} from "./types";

const pageSizes = [10, 20, 50];

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminTransferVehiclePricesPage() {
  const [language, setLanguage] = useState<TransferVehiclePriceLanguage>("en");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isCreating, setIsCreating] = useState(false);
  const [editingPrice, setEditingPrice] =
    useState<TransferVehiclePrice | null>(null);
  const [priceToDelete, setPriceToDelete] =
    useState<TransferVehiclePrice | null>(null);

  const listQuery = useTransferVehiclePricesQuery({
    language,
    pageNumber,
    pageSize,
  });
  const deleteMutation = useDeleteTransferVehiclePriceMutation();

  const prices = listQuery.data?.data ?? [];
  const hasNextPage = prices.length >= pageSize;
  const queryError = listQuery.error
    ? getErrorText(listQuery.error, "Unable to load transfer vehicle prices.")
    : "";

  function handleDelete() {
    if (!priceToDelete) return;
    deleteMutation.mutate(priceToDelete.id, {
      onSuccess: () => setPriceToDelete(null),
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
            Vehicle Prices
          </h1>
          <p className="mt-3 max-w-[680px] text-base leading-[1.7] text-[var(--color-muted)]">
            Configure USD route prices between pickup locations, drop-off
            locations, and vehicle types.
          </p>
        </div>

        <button
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] sm:w-fit"
          onClick={() => setIsCreating(true)}
          type="button"
        >
          <Plus size={18} />
          <span>Add vehicle price</span>
        </button>
      </div>

      <section className="flex flex-wrap items-center gap-3 rounded-lg border border-black/5 bg-white p-4 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <select
          aria-label="Language"
          className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none transition focus:border-[var(--color-ocean)]"
          onChange={(e) => {
            setPageNumber(1);
            setLanguage(e.target.value as TransferVehiclePriceLanguage);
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
            Route price list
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
              <span>Loading prices</span>
            </div>
          </div>
        ) : null}

        {!queryError && !listQuery.isLoading && prices.length === 0 ? (
          <div className="grid min-h-[260px] place-items-center px-4 py-12 text-center">
            <div>
              <DollarSign
                className="mx-auto text-[var(--color-ocean)]"
                size={34}
              />
              <h2 className="mt-4 text-xl font-bold text-[var(--color-deep-ocean)]">
                No vehicle prices found
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Add a route price linking a vehicle type with pickup and
                drop-off locations.
              </p>
            </div>
          </div>
        ) : null}

        {!queryError && prices.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead className="border-b border-black/5 bg-[#f8faf9] text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                <tr>
                  <th className="px-4 py-3">Vehicle</th>
                  <th className="px-4 py-3">From</th>
                  <th className="px-4 py-3">To</th>
                  <th className="px-4 py-3">Price (USD)</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {prices.map((item) => (
                  <tr key={item.id} className="hover:bg-[#f8faf9]/70">
                    <td className="px-4 py-3 font-semibold text-[var(--color-deep-ocean)]">
                      {item.vehicleName}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">
                      {item.fromLocation}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">
                      {item.toLocation}
                    </td>
                    <td className="px-4 py-3 font-bold text-[var(--color-ocean)]">
                      ${item.priceUsd}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingPrice(item)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-black/10 px-3 text-xs font-semibold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
                        >
                          <Pencil size={14} />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setPriceToDelete(item)}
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
        <VehiclePriceModal
          language={language}
          onClose={() => setIsCreating(false)}
          title="Add Vehicle Price"
        />
      ) : null}

      {editingPrice ? (
        <VehiclePriceModal
          language={language}
          price={editingPrice}
          onClose={() => setEditingPrice(null)}
          title="Edit Vehicle Price"
        />
      ) : null}

      {priceToDelete ? (
        <AdminDeletePopup
          title="Delete vehicle price?"
          message={`Delete price for "${priceToDelete.vehicleName}" (${priceToDelete.fromLocation} → ${priceToDelete.toLocation})?`}
          error={
            deleteMutation.error
              ? getErrorText(deleteMutation.error, "Unable to delete price.")
              : undefined
          }
          isPending={deleteMutation.isPending}
          onCancel={() => setPriceToDelete(null)}
          onConfirm={handleDelete}
        />
      ) : null}
    </div>
  );
}

function VehiclePriceModal({
  title,
  language,
  price,
  onClose,
}: {
  title: string;
  language: TransferVehiclePriceLanguage;
  price?: TransferVehiclePrice;
  onClose: () => void;
}) {
  const vehiclesQuery = useVehicleTypeTransfersQuery({
    pageNumber: 1,
    pageSize: 100,
    language,
  });
  const fromQuery = useTransferFromLocationsQuery({
    pageNumber: 1,
    pageSize: 100,
    language,
  });
  const toQuery = useTransferToLocationsQuery({
    pageNumber: 1,
    pageSize: 100,
    language,
  });
  const createMutation = useCreateTransferVehiclePriceMutation();
  const updateMutation = useUpdateTransferVehiclePriceMutation();

  const [vehicleTypeTransferId, setVehicleTypeTransferId] = useState(
    price?.vehicleTypeTransferId ?? "",
  );
  const [fromId, setFromId] = useState(price?.fromId ?? "");
  const [toId, setToId] = useState(price?.toId ?? "");
  const [priceUsd, setPriceUsd] = useState(String(price?.priceUsd ?? ""));

  const isPending = createMutation.isPending || updateMutation.isPending;
  const mutationError = createMutation.error ?? updateMutation.error;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!vehicleTypeTransferId || !fromId || !toId || priceUsd === "") return;

    const payload = {
      vehicleTypeTransferId,
      fromId,
      toId,
      priceUsd: Number(priceUsd),
    };

    if (price) {
      updateMutation.mutate(
        { id: price.id, ...payload },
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
      widthClassName="max-w-[520px]"
    >
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="vp-vehicle"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              Vehicle Type *
            </label>
            <select
              id="vp-vehicle"
              required
              value={vehicleTypeTransferId}
              onChange={(e) => setVehicleTypeTransferId(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            >
              <option value="">Select vehicle type</option>
              {(vehiclesQuery.data?.data ?? []).map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.fromPerson}–{v.toPerson} persons)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="vp-from"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              From Location *
            </label>
            <select
              id="vp-from"
              required
              value={fromId}
              onChange={(e) => setFromId(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            >
              <option value="">Select pickup location</option>
              {(fromQuery.data?.data ?? []).map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="vp-to"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              To Location *
            </label>
            <select
              id="vp-to"
              required
              value={toId}
              onChange={(e) => setToId(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            >
              <option value="">Select drop-off location</option>
              {(toQuery.data?.data ?? []).map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="vp-price"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              Price (USD) *
            </label>
            <input
              id="vp-price"
              type="number"
              min={0}
              step="0.01"
              required
              value={priceUsd}
              onChange={(e) => setPriceUsd(e.target.value)}
              placeholder="0.00"
              className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            />
          </div>

          {mutationError ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {getErrorText(mutationError, "Unable to save vehicle price.")}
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
              disabled={isPending}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-ocean)] px-5 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] disabled:opacity-50"
            >
              {isPending ? <Loader2 className="animate-spin" size={16} /> : null}
              <span>{price ? "Save changes" : "Create"}</span>
            </button>
          </div>
        </form>
      </div>
    </AdminDrawerFrame>
  );
}
