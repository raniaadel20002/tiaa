"use client";

import { Calculator, Loader2, Search } from "lucide-react";
import { type FormEvent, useState } from "react";

import { adminLanguageOptions } from "@/src/features/admin/shared/languages";
import { useTransferFromLocationsQuery } from "@/src/features/admin/transfer-from-locations/hooks";
import { useTransferToLocationsQuery } from "@/src/features/admin/transfer-to-locations/hooks";
import {
  useMatchTransferMutation,
  usePreviewTransferMutation,
} from "./hooks";
import type { TransferLanguage } from "./types";

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminTransfersPage() {
  const [language, setLanguage] = useState<TransferLanguage>("en");
  const [currency, setCurrency] = useState("USD");
  const [fromLocationId, setFromLocationId] = useState("");
  const [toLocationId, setToLocationId] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [tripType, setTripType] = useState("1");
  const [additionalHours, setAdditionalHours] = useState("0");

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

  const matchMutation = useMatchTransferMutation();
  const previewMutation = usePreviewTransferMutation();

  function handleMatch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!fromLocationId || !toLocationId) return;

    matchMutation.mutate({
      body: {
        fromLocationId,
        toLocationId,
        adults: Number(adults),
        children: Number(children),
        tripType: Number(tripType),
      },
      options: { language, currency: currency.trim() || "USD" },
    });
  }

  function handlePreview() {
    if (!fromLocationId || !toLocationId) return;

    previewMutation.mutate({
      body: {
        fromLocationId,
        toLocationId,
        adults: Number(adults),
        children: Number(children),
        tripType: Number(tripType),
        additionalHours: Number(additionalHours),
      },
      options: { language, currency: currency.trim() || "USD" },
    });
  }

  const matchData = matchMutation.data?.data;
  const previewData = previewMutation.data?.data;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-ocean)]">
          Transfers
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--color-deep-ocean)] sm:text-4xl">
          Transfer Match &amp; Preview
        </h1>
        <p className="mt-3 max-w-[680px] text-base leading-[1.7] text-[var(--color-muted)]">
          Match the best transfer vehicle for a route and preview pricing
          including round-trip discounts and additional hours.
        </p>
      </div>

      <form
        onSubmit={handleMatch}
        className="space-y-5 rounded-lg border border-black/5 bg-white p-6 shadow-[0_12px_30px_rgba(0,69,96,0.08)]"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="tr-lang"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              Language
            </label>
            <select
              id="tr-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value as TransferLanguage)}
              className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            >
              {adminLanguageOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label} ({opt.displayCode})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="tr-currency"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              Currency
            </label>
            <input
              id="tr-currency"
              type="text"
              value={currency}
              onChange={(e) => setCurrency(e.target.value.toUpperCase())}
              placeholder="USD"
              className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            />
          </div>

          <div>
            <label
              htmlFor="tr-from"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              From Location *
            </label>
            <select
              id="tr-from"
              required
              value={fromLocationId}
              onChange={(e) => setFromLocationId(e.target.value)}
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
              htmlFor="tr-to"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              To Location *
            </label>
            <select
              id="tr-to"
              required
              value={toLocationId}
              onChange={(e) => setToLocationId(e.target.value)}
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
              htmlFor="tr-adults"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              Adults
            </label>
            <input
              id="tr-adults"
              type="number"
              min={0}
              value={adults}
              onChange={(e) => setAdults(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            />
          </div>

          <div>
            <label
              htmlFor="tr-children"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              Children
            </label>
            <input
              id="tr-children"
              type="number"
              min={0}
              value={children}
              onChange={(e) => setChildren(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            />
          </div>

          <div>
            <label
              htmlFor="tr-trip-type"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              Trip Type
            </label>
            <select
              id="tr-trip-type"
              value={tripType}
              onChange={(e) => setTripType(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            >
              <option value="1">One Way (1)</option>
              <option value="2">Round Trip (2)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="tr-extra-hours"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-deep-ocean)]"
            >
              Additional Hours (Preview)
            </label>
            <input
              id="tr-extra-hours"
              type="number"
              min={0}
              step="1"
              value={additionalHours}
              onChange={(e) => setAdditionalHours(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={
              matchMutation.isPending || !fromLocationId || !toLocationId
            }
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--color-ocean)] px-5 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] disabled:opacity-50"
          >
            {matchMutation.isPending ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <Search size={16} />
            )}
            <span>Match Vehicle</span>
          </button>

          <button
            type="button"
            onClick={handlePreview}
            disabled={
              previewMutation.isPending || !fromLocationId || !toLocationId
            }
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--color-ocean)] px-5 text-sm font-bold text-[var(--color-ocean)] transition hover:bg-[var(--color-ocean)] hover:text-white disabled:opacity-50"
          >
            {previewMutation.isPending ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <Calculator size={16} />
            )}
            <span>Preview Pricing</span>
          </button>
        </div>

        {matchMutation.error ? (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {getErrorText(matchMutation.error, "Unable to match transfer.")}
          </p>
        ) : null}

        {previewMutation.error ? (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {getErrorText(
              previewMutation.error,
              "Unable to preview transfer pricing.",
            )}
          </p>
        ) : null}
      </form>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {matchData ? (
          <section className="rounded-lg border border-black/5 bg-white p-6 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
            <h2 className="text-lg font-bold text-[var(--color-deep-ocean)]">
              Match Result
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Vehicle
                </dt>
                <dd className="mt-1 font-semibold text-[var(--color-deep-ocean)]">
                  {matchData.vehicleName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Capacity / Persons
                </dt>
                <dd className="mt-1 font-semibold text-[var(--color-deep-ocean)]">
                  {matchData.fromPerson}–{matchData.toPerson} ({matchData.totalPersons} total)
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Route
                </dt>
                <dd className="mt-1 text-[var(--color-deep-ocean)]">
                  {matchData.fromLocation} → {matchData.toLocation}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Trip Type
                </dt>
                <dd className="mt-1 text-[var(--color-deep-ocean)]">
                  {matchData.tripType}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Outbound Price
                </dt>
                <dd className="mt-1 font-bold text-[var(--color-ocean)]">
                  {matchData.outboundPrice} {matchData.currency}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Return Price
                </dt>
                <dd className="mt-1 font-bold text-[var(--color-ocean)]">
                  {matchData.returnPrice} {matchData.currency}
                </dd>
              </div>
            </dl>
          </section>
        ) : null}

        {previewData ? (
          <section className="rounded-lg border border-black/5 bg-white p-6 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
            <h2 className="text-lg font-bold text-[var(--color-deep-ocean)]">
              Pricing Preview
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Vehicle
                </dt>
                <dd className="mt-1 font-semibold text-[var(--color-deep-ocean)]">
                  {previewData.vehicleName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Trip Type
                </dt>
                <dd className="mt-1 text-[var(--color-deep-ocean)]">
                  {previewData.tripType}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Combined Price
                </dt>
                <dd className="mt-1 text-[var(--color-deep-ocean)]">
                  {previewData.pricing.combinedPrice}{" "}
                  {previewData.pricing.currency}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Discount ({previewData.pricing.discountPercentage}%)
                </dt>
                <dd className="mt-1 text-[var(--color-deep-ocean)]">
                  -{previewData.pricing.discountAmount}{" "}
                  {previewData.pricing.currency}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Additional Hours ({previewData.pricing.additionalHours})
                </dt>
                <dd className="mt-1 text-[var(--color-deep-ocean)]">
                  {previewData.pricing.additionalHoursCost}{" "}
                  {previewData.pricing.currency}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--color-muted)]">
                  Final Price
                </dt>
                <dd className="mt-1 text-lg font-extrabold text-[var(--color-ocean)]">
                  {previewData.pricing.finalPrice}{" "}
                  {previewData.pricing.currency}
                </dd>
              </div>
            </dl>
          </section>
        ) : null}
      </div>
    </div>
  );
}
