"use client";

import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Eye,
  Loader2,
  Plus,
  Search,
} from "lucide-react";
import { type FormEvent, useState } from "react";

import { useCountryTransfersQuery } from "@/src/features/admin/country-transfers/hooks";
import { AdminDrawerFrame } from "@/src/features/admin/shared/admin-drawer-frame";
import { adminLanguageOptions } from "@/src/features/admin/shared/languages";
import { useTransferFromLocationsQuery } from "@/src/features/admin/transfer-from-locations/hooks";
import { useTransferToLocationsQuery } from "@/src/features/admin/transfer-to-locations/hooks";
import {
  useCompleteTransferBookingMutation,
  useCreateTransferBookingMutation,
  useTransferBookingQuery,
  useTransferBookingsByCustomerQuery,
  useTransferBookingsByStatusQuery,
  useTransferBookingsQuery,
  useUpdateTransferBookingStatusMutation,
} from "./hooks";
import type {
  TransferBooking,
  TransferBookingLanguage,
  TransferBookingStatusValue,
} from "./types";

const pageSizes = [10, 20, 50];
const statusValues: TransferBookingStatusValue[] = [0, 1, 2, 3];
const transferStatusLabels: Record<TransferBookingStatusValue, string> = {
  0: "Pending",
  1: "Confirmed",
  2: "Finished",
  3: "Cancelled",
};

function formatTransferStatus(status: string | number | null | undefined) {
  if (status === null || status === undefined) return "Pending";
  if (typeof status === "number" && status in transferStatusLabels) {
    return transferStatusLabels[status as TransferBookingStatusValue];
  }
  const normalized = String(status).trim().toLowerCase();
  if (normalized === "0" || normalized === "pending") return "Pending";
  if (normalized === "1" || normalized === "confirmed") return "Confirmed";
  if (
    normalized === "2" ||
    normalized === "finished" ||
    normalized === "completed"
  ) {
    return "Finished";
  }
  if (normalized === "3" || normalized === "cancelled" || normalized === "canceled") {
    return "Cancelled";
  }
  return String(status);
}

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminTransferBookingsPage() {
  const [language, setLanguage] = useState<TransferBookingLanguage>("en");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [statusFilter, setStatusFilter] = useState<
    TransferBookingStatusValue | ""
  >("");
  const [emailInput, setEmailInput] = useState("");
  const [emailFilter, setEmailFilter] = useState("");

  const [isCreating, setIsCreating] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(
    null,
  );
  const [completingBooking, setCompletingBooking] =
    useState<TransferBooking | null>(null);

  const isFilteredByEmail = Boolean(emailFilter);
  const isFilteredByStatus = !isFilteredByEmail && statusFilter !== "";

  const allQuery = useTransferBookingsQuery({
    pageNumber,
    pageSize,
    language,
  });
  const statusQuery = useTransferBookingsByStatusQuery(
    isFilteredByStatus
      ? {
          status: statusFilter as TransferBookingStatusValue,
          pageNumber,
          pageSize,
          language,
        }
      : null,
  );
  const customerQuery = useTransferBookingsByCustomerQuery(
    isFilteredByEmail
      ? { email: emailFilter, pageNumber, pageSize, language }
      : null,
  );
  const updateStatusMutation = useUpdateTransferBookingStatusMutation();

  const activeQuery = isFilteredByEmail
    ? customerQuery
    : isFilteredByStatus
      ? statusQuery
      : allQuery;
  const bookings = activeQuery.data?.data ?? [];
  const hasNextPage = bookings.length >= pageSize;
  const queryError = activeQuery.error
    ? getErrorText(activeQuery.error, "Unable to load transfer bookings.")
    : "";

  function handleEmailSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPageNumber(1);
    setEmailFilter(emailInput.trim());
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-ocean)]">
            Transfers
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--color-deep-ocean)] sm:text-4xl">
            Transfer Bookings
          </h1>
          <p className="mt-3 max-w-[680px] text-base leading-[1.7] text-[var(--color-muted)]">
            Review, filter, create, update status, and complete transfer
            bookings.
          </p>
        </div>
      </div>

      <section className="flex flex-col gap-3 rounded-lg border border-black/5 bg-white p-4 shadow-[0_12px_30px_rgba(0,69,96,0.08)] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Language"
            className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            onChange={(e) => {
              setPageNumber(1);
              setLanguage(e.target.value as TransferBookingLanguage);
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
            aria-label="Filter by status"
            className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            value={statusFilter}
            onChange={(e) => {
              setPageNumber(1);
              setEmailFilter("");
              setEmailInput("");
              setStatusFilter(
                e.target.value === ""
                  ? ""
                  : (Number(e.target.value) as TransferBookingStatusValue),
              );
            }}
          >
            <option value="">All statuses</option>
            {statusValues.map((status) => (
              <option key={status} value={status}>
                {transferStatusLabels[status]}
              </option>
            ))}
          </select>

          <select
            aria-label="Page size"
            className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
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

        <form onSubmit={handleEmailSearch} className="flex items-center gap-2">
          <input
            type="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="Filter by customer email..."
            className="h-11 w-60 rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
          />
          <button
            type="submit"
            className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[var(--color-ocean)] px-3.5 text-sm font-semibold text-[var(--color-ocean)] transition hover:bg-[var(--color-ocean)] hover:text-white"
          >
            <Search size={15} />
            Filter
          </button>
          {emailFilter ? (
            <button
              type="button"
              onClick={() => {
                setEmailFilter("");
                setEmailInput("");
                setPageNumber(1);
              }}
              className="inline-flex h-11 items-center rounded-lg border border-black/10 px-3 text-xs font-semibold text-[var(--color-muted)]"
            >
              Clear
            </button>
          ) : null}
        </form>
      </section>

      <section className="overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
          <p className="text-sm font-bold text-[var(--color-deep-ocean)]">
            Transfer booking list
          </p>
          {activeQuery.isFetching ? (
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

        {!queryError && activeQuery.isLoading ? (
          <div className="grid min-h-[260px] place-items-center text-[var(--color-deep-ocean)]">
            <div className="flex items-center gap-3 text-sm font-semibold">
              <Loader2 className="animate-spin" size={20} />
              <span>Loading transfer bookings</span>
            </div>
          </div>
        ) : null}

        {!queryError && !activeQuery.isLoading && bookings.length === 0 ? (
          <div className="grid min-h-[260px] place-items-center px-4 py-12 text-center">
            <div>
              <ClipboardList
                className="mx-auto text-[var(--color-ocean)]"
                size={34}
              />
              <h2 className="mt-4 text-xl font-bold text-[var(--color-deep-ocean)]">
                No transfer bookings found
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                No bookings matched the current filter.
              </p>
            </div>
          </div>
        ) : null}

        {!queryError && bookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse text-left text-sm">
              <thead className="border-b border-black/5 bg-[#f8faf9] text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                <tr>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Route</th>
                  <th className="px-4 py-3">Date / Time</th>
                  <th className="px-4 py-3">Vehicle</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-[#f8faf9]/70">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[var(--color-deep-ocean)]">
                        {booking.customerName}
                      </p>
                      <p className="text-xs text-[var(--color-muted)]">
                        {booking.email}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-[var(--color-deep-ocean)]">
                      {booking.fromLocationName} → {booking.toLocationName}
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--color-muted)]">
                      <p>
                        {booking.tripDate
                          ? new Date(booking.tripDate).toLocaleDateString()
                          : "-"}
                      </p>
                      <p>{booking.tripTime || "-"}</p>
                    </td>
                    <td className="px-4 py-3 text-[var(--color-deep-ocean)]">
                      <p className="font-medium">{booking.vehicleName}</p>
                      <p className="text-xs text-[var(--color-muted)]">
                        {booking.totalPersons} person(s)
                      </p>
                    </td>
                    <td className="px-4 py-3 font-bold text-[var(--color-ocean)]">
                      {booking.pricing
                        ? `${booking.pricing.finalPriceConverted} ${booking.pricing.currency}`
                        : "-"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1.5">
                        <span className="inline-flex w-fit rounded-full bg-[#edf6f4] px-2.5 py-0.5 text-xs font-bold text-[var(--color-deep-ocean)]">
                          {formatTransferStatus(booking.status)}
                        </span>
                        <select
                          aria-label={`Change status for ${booking.customerName}`}
                          defaultValue=""
                          disabled={updateStatusMutation.isPending}
                          onChange={(e) => {
                            if (e.target.value === "") return;
                            updateStatusMutation.mutate({
                              id: booking.id,
                              status: Number(
                                e.target.value,
                              ) as TransferBookingStatusValue,
                            });
                            e.target.value = "";
                          }}
                          className="h-8 rounded border border-black/10 bg-white px-2 text-xs text-[var(--color-deep-ocean)]"
                        >
                          <option value="">Update status...</option>
                          {statusValues.map((status) => (
                            <option key={status} value={status}>
                              {transferStatusLabels[status]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedBookingId(booking.id)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-black/10 px-3 text-xs font-semibold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
                        >
                          <Eye size={14} />
                          View
                        </button>
                        {!booking.isCompleted ? (
                          <button
                            type="button"
                            onClick={() => setCompletingBooking(booking)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--color-ocean)] px-3 text-xs font-bold text-white transition hover:bg-[var(--color-deep-ocean)]"
                          >
                            <CheckCircle2 size={14} />
                            Complete
                          </button>
                        ) : null}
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
              disabled={pageNumber <= 1 || activeQuery.isFetching}
              onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-black/10 px-3 font-semibold text-[var(--color-deep-ocean)] disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Prev
            </button>
            <button
              type="button"
              disabled={!hasNextPage || activeQuery.isFetching}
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
        <CreateTransferBookingModal
          language={language}
          onClose={() => setIsCreating(false)}
        />
      ) : null}

      {selectedBookingId ? (
        <BookingDetailModal
          bookingId={selectedBookingId}
          language={language}
          onClose={() => setSelectedBookingId(null)}
        />
      ) : null}

      {completingBooking ? (
        <CompleteBookingModal
          booking={completingBooking}
          language={language}
          onClose={() => setCompletingBooking(null)}
        />
      ) : null}
    </div>
  );
}

function CreateTransferBookingModal({
  language,
  onClose,
}: {
  language: TransferBookingLanguage;
  onClose: () => void;
}) {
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
  const countriesQuery = useCountryTransfersQuery({
    pageNumber: 1,
    pageSize: 100,
    language,
  });
  const createMutation = useCreateTransferBookingMutation();

  const [currency, setCurrency] = useState("USD");
  const [fromLocationId, setFromLocationId] = useState("");
  const [toLocationId, setToLocationId] = useState("");
  const [countryTransferId, setCountryTransferId] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [tripType, setTripType] = useState("1");
  const [tripDate, setTripDate] = useState("");
  const [tripTime, setTripTime] = useState("12:00");
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [communicationMethod, setCommunicationMethod] = useState("0");
  const [luggageCount, setLuggageCount] = useState("1");
  const [notes, setNotes] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!fromLocationId || !toLocationId || !countryTransferId || !tripDate) {
      return;
    }

    createMutation.mutate(
      {
        values: {
          fromLocationId,
          toLocationId,
          adults: Number(adults),
          children: Number(children),
          tripType: Number(tripType),
          tripDate: new Date(tripDate).toISOString(),
          tripTime,
          customerName: customerName.trim(),
          countryTransferId: Number(countryTransferId),
          email: email.trim(),
          communicationMethod: Number(communicationMethod),
          phoneNumber: phoneNumber.trim(),
          luggageCount: Number(luggageCount),
          notes: notes.trim(),
        },
        options: { language, currency: currency.trim() || "USD" },
      },
      { onSuccess: onClose },
    );
  }

  return (
    <AdminDrawerFrame
      closeOnBackdropClick={false}
      eyebrow="Transfer Bookings"
      onClose={() => {
        if (!createMutation.isPending) onClose();
      }}
      title="Create Transfer Booking"
      widthClassName="max-w-[680px]"
    >
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                From Location *
              </label>
              <select
                required
                value={fromLocationId}
                onChange={(e) => setFromLocationId(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm"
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
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                To Location *
              </label>
              <select
                required
                value={toLocationId}
                onChange={(e) => setToLocationId(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm"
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
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Customer Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Country *
              </label>
              <select
                required
                value={countryTransferId}
                onChange={(e) => setCountryTransferId(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm"
              >
                <option value="">Select country</option>
                {(countriesQuery.data?.data ?? []).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Trip Date *
              </label>
              <input
                type="date"
                required
                value={tripDate}
                onChange={(e) => setTripDate(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Trip Time *
              </label>
              <input
                type="time"
                required
                value={tripTime}
                onChange={(e) => setTripTime(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Adults
              </label>
              <input
                type="number"
                min={0}
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Children
              </label>
              <input
                type="number"
                min={0}
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Trip Type
              </label>
              <select
                value={tripType}
                onChange={(e) => setTripType(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm"
              >
                <option value="1">One Way (1)</option>
                <option value="2">Round Trip (2)</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Currency
              </label>
              <input
                type="text"
                value={currency}
                onChange={(e) => setCurrency(e.target.value.toUpperCase())}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Communication Method
              </label>
              <input
                type="number"
                min={0}
                value={communicationMethod}
                onChange={(e) => setCommunicationMethod(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
                Luggage Count
              </label>
              <input
                type="number"
                min={0}
                value={luggageCount}
                onChange={(e) => setLuggageCount(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]">
              Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border border-black/10 p-3 text-sm"
            />
          </div>

          {createMutation.error ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {getErrorText(
                createMutation.error,
                "Unable to create transfer booking.",
              )}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              disabled={createMutation.isPending}
              onClick={onClose}
              className="h-10 rounded-lg border border-black/10 px-4 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-ocean)] px-5 text-sm font-bold text-white disabled:opacity-50"
            >
              {createMutation.isPending ? (
                <Loader2 className="animate-spin" size={16} />
              ) : null}
              <span>Create booking</span>
            </button>
          </div>
        </form>
      </div>
    </AdminDrawerFrame>
  );
}

function BookingDetailModal({
  bookingId,
  language,
  onClose,
}: {
  bookingId: string;
  language: TransferBookingLanguage;
  onClose: () => void;
}) {
  const detailQuery = useTransferBookingQuery(bookingId, language);
  const booking = detailQuery.data?.data;

  return (
    <AdminDrawerFrame
      closeOnBackdropClick={false}
      eyebrow="Transfer Bookings"
      onClose={onClose}
      title="Booking Details"
      widthClassName="max-w-[640px]"
    >
      <div className="p-6">

        {detailQuery.isLoading ? (
          <div className="grid min-h-[180px] place-items-center">
            <Loader2 className="animate-spin text-[var(--color-ocean)]" />
          </div>
        ) : detailQuery.error ? (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {getErrorText(detailQuery.error, "Unable to load booking details.")}
          </p>
        ) : booking ? (
          <div className="mt-4 space-y-4 text-sm">
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Customer
                </dt>
                <dd className="font-semibold text-[var(--color-deep-ocean)]">
                  {booking.customerName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Contact
                </dt>
                <dd>
                  {booking.email} · {booking.phoneNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Country
                </dt>
                <dd>{booking.countryTransferName}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Route
                </dt>
                <dd>
                  {booking.fromLocationName} → {booking.toLocationName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Vehicle
                </dt>
                <dd>
                  {booking.vehicleName} ({booking.vehicleFromPerson}–
                  {booking.vehicleToPerson})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Passengers / Luggage
                </dt>
                <dd>
                  {booking.adults} adults, {booking.children} children ·{" "}
                  {booking.luggageCount} bags
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Status
                </dt>
                <dd className="font-bold">
                  {formatTransferStatus(booking.status)}{" "}
                  {booking.isCompleted ? "(Finished)" : "(Open)"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Final Price
                </dt>
                <dd className="font-bold text-[var(--color-ocean)]">
                  {booking.pricing
                    ? `${booking.pricing.finalPriceConverted} ${booking.pricing.currency} ($${booking.pricing.finalPriceUsd} USD)`
                    : "-"}
                </dd>
              </div>
            </dl>
            {booking.notes ? (
              <div className="rounded-lg bg-[#f8faf9] p-3">
                <p className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Notes
                </p>
                <p className="mt-1">{booking.notes}</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </AdminDrawerFrame>
  );
}

function CompleteBookingModal({
  booking,
  language,
  onClose,
}: {
  booking: TransferBooking;
  language: TransferBookingLanguage;
  onClose: () => void;
}) {
  const completeMutation = useCompleteTransferBookingMutation();
  const [additionalHours, setAdditionalHours] = useState(
    String(booking.pricing?.additionalHours ?? 0),
  );

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    completeMutation.mutate(
      {
        bookingId: booking.id,
        additionalHours: Number(additionalHours),
        language,
      },
      { onSuccess: onClose },
    );
  }

  return (
    <AdminDrawerFrame
      closeOnBackdropClick={false}
      eyebrow="Transfer Bookings"
      onClose={() => {
        if (!completeMutation.isPending) onClose();
      }}
      title="Complete Booking"
      widthClassName="max-w-[480px]"
    >
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-[var(--color-muted)]">
            Mark <strong>{booking.customerName}</strong>&apos;s transfer as
            completed and enter any additional hours.
          </p>

          <div>
            <label
              htmlFor="complete-hours"
              className="mb-1.5 block text-xs font-bold uppercase text-[var(--color-deep-ocean)]"
            >
              Additional Hours
            </label>
            <input
              id="complete-hours"
              type="number"
              min={0}
              step="1"
              required
              value={additionalHours}
              onChange={(e) => setAdditionalHours(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm"
            />
          </div>

          {completeMutation.error ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {getErrorText(
                completeMutation.error,
                "Unable to complete booking.",
              )}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              disabled={completeMutation.isPending}
              onClick={onClose}
              className="h-10 rounded-lg border border-black/10 px-4 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={completeMutation.isPending}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-ocean)] px-5 text-sm font-bold text-white disabled:opacity-50"
            >
              {completeMutation.isPending ? (
                <Loader2 className="animate-spin" size={16} />
              ) : null}
              <span>Complete</span>
            </button>
          </div>
        </form>
      </div>
    </AdminDrawerFrame>
  );
}
