"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { useDestinationsQuery } from "@/src/features/categories/api/get-destinations";
import { useTripTypesQuery } from "@/src/features/tours/api/get-trip-types";

export interface TripsFilterState {
  destinationId?: number;
  minPrice?: number;
  maxPrice?: number;
  typeId?: number;
  searchItem?: string;
}

interface TripsToolbarProps {
  filters: TripsFilterState;
  setFilters: React.Dispatch<React.SetStateAction<TripsFilterState>>;
  searchItem: string;
  setSearchItem: (val: string) => void;
  onClearFilters: () => void;
}

export function TripsToolbar({
  filters,
  setFilters,
  searchItem,
  setSearchItem,
  onClearFilters,
}: TripsToolbarProps) {
  const sidebarT = useTranslations("TripsPage.sidebar");
  const toolbarT = useTranslations("TripsPage.toolbar");

  const { data: destinations } = useDestinationsQuery(false);
  const { data: tripTypes } = useTripTypesQuery();

  const [isBudgetOpen, setIsBudgetOpen] = useState(false);
  const [draftMin, setDraftMin] = useState(
    filters.minPrice !== undefined ? String(filters.minPrice) : "",
  );
  const [draftMax, setDraftMax] = useState(
    filters.maxPrice !== undefined ? String(filters.maxPrice) : "",
  );
  const budgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (budgetRef.current && !budgetRef.current.contains(e.target as Node)) {
        setIsBudgetOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const openBudgetPopover = () => {
    if (!isBudgetOpen) {
      setDraftMin(
        filters.minPrice !== undefined ? String(filters.minPrice) : "",
      );
      setDraftMax(
        filters.maxPrice !== undefined ? String(filters.maxPrice) : "",
      );
    }
    setIsBudgetOpen((prev) => !prev);
  };

  const applyBudget = () => {
    const parsedMin =
      draftMin.trim() !== "" && Number.isFinite(Number(draftMin))
        ? Number(draftMin)
        : undefined;
    const parsedMax =
      draftMax.trim() !== "" && Number.isFinite(Number(draftMax))
        ? Number(draftMax)
        : undefined;

    setFilters((prev) => ({
      ...prev,
      minPrice: parsedMin,
      maxPrice: parsedMax,
    }));
    setIsBudgetOpen(false);
  };

  const budgetLabel = (() => {
    if (filters.minPrice !== undefined && filters.maxPrice !== undefined) {
      return `€${filters.minPrice} – €${filters.maxPrice}`;
    }
    if (filters.minPrice !== undefined) {
      return `${sidebarT("min")} €${filters.minPrice}`;
    }
    if (filters.maxPrice !== undefined) {
      return `${sidebarT("max")} €${filters.maxPrice}`;
    }
    return sidebarT("setBudget");
  })();

  const hasActiveFilters = Boolean(
    filters.destinationId ||
      filters.minPrice !== undefined ||
      filters.maxPrice !== undefined ||
      filters.typeId ||
      searchItem,
  );

  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* 1. Trip Type */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="trips-filter-type"
            className="flex items-center gap-1.5 text-[13px] font-semibold text-[#075664]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Trips/svg.svg"
              alt=""
              aria-hidden="true"
              className="size-3.5 shrink-0"
            />
            <span>{sidebarT("tripsTypes")}</span>
          </label>
          <div className="relative">
            <select
              id="trips-filter-type"
              suppressHydrationWarning
              value={filters.typeId || ""}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  typeId: e.target.value ? Number(e.target.value) : undefined,
                }))
              }
              className="h-[44px] w-full appearance-none rounded-full border border-[#888888]/60 bg-white pl-4 pr-10 text-[14px] text-[#075664] outline-none transition-colors focus:border-[#075664] cursor-pointer"
            >
              <option value="">{sidebarT("allTrips")}</option>
              {tripTypes?.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name.trim()}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#075664]"
            />
          </div>
        </div>

        {/* 2. Destination */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="trips-filter-destination"
            className="flex items-center gap-1.5 text-[13px] font-semibold text-[#075664]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Trips/svg%20(1).svg"
              alt=""
              aria-hidden="true"
              className="size-3.5 shrink-0"
            />
            <span>{sidebarT("destination")}</span>
          </label>
          <div className="relative">
            <select
              id="trips-filter-destination"
              suppressHydrationWarning
              value={filters.destinationId || ""}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  destinationId: e.target.value
                    ? Number(e.target.value)
                    : undefined,
                }))
              }
              className="h-[44px] w-full appearance-none rounded-full border border-[#888888]/60 bg-white pl-4 pr-10 text-[14px] text-[#075664] outline-none transition-colors focus:border-[#075664] cursor-pointer"
            >
              <option value="">{sidebarT("anyDestination")}</option>
              {destinations?.map((dest) => (
                <option key={dest.id} value={dest.id}>
                  {dest.name.trim()}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#075664]"
            />
          </div>
        </div>

        {/* 3. Price Range (Popover Dropdown) */}
        <div className="relative flex flex-col gap-2" ref={budgetRef}>
          <span className="flex items-center gap-1.5 text-[13px] font-semibold text-[#075664]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Trips/svg%20(2).svg"
              alt=""
              aria-hidden="true"
              className="size-3.5 shrink-0"
            />
            <span>{sidebarT("priceRange")}</span>
          </span>

          <button
            type="button"
            aria-expanded={isBudgetOpen}
            onClick={openBudgetPopover}
            className={`flex h-[44px] w-full items-center justify-between rounded-full border bg-white px-4 text-[14px] text-[#075664] outline-none transition-colors cursor-pointer ${
              isBudgetOpen ? "border-[#075664]" : "border-[#888888]/60"
            }`}
          >
            <span className="truncate">{budgetLabel}</span>
            {isBudgetOpen ? (
              <ChevronUp size={16} className="shrink-0 text-[#075664]" />
            ) : (
              <ChevronDown size={16} className="shrink-0 text-[#075664]" />
            )}
          </button>

          {isBudgetOpen && (
            <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-[18px] border border-[#dfe9e6] bg-white p-4 shadow-[0_14px_36px_rgba(7,86,100,0.16)]">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="trips-budget-min"
                    className="text-[12px] font-medium text-[#075664]"
                  >
                    {sidebarT("minPrice")}
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-[#888888]">
                      €
                    </span>
                    <input
                      id="trips-budget-min"
                      type="number"
                      min={0}
                      placeholder="0"
                      value={draftMin}
                      onChange={(e) => setDraftMin(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") applyBudget();
                      }}
                      className="h-[38px] w-full rounded-[12px] border border-[#dfe9e6] bg-[#F6F7F3] pl-7 pr-2.5 text-[14px] text-[#075664] outline-none focus:border-[#075664] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="trips-budget-max"
                    className="text-[12px] font-medium text-[#075664]"
                  >
                    {sidebarT("maxPrice")}
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-[#888888]">
                      €
                    </span>
                    <input
                      id="trips-budget-max"
                      type="number"
                      min={0}
                      placeholder="500"
                      value={draftMax}
                      onChange={(e) => setDraftMax(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") applyBudget();
                      }}
                      className="h-[38px] w-full rounded-[12px] border border-[#dfe9e6] bg-[#F6F7F3] pl-7 pr-2.5 text-[14px] text-[#075664] outline-none focus:border-[#075664] focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={applyBudget}
                className="mt-3.5 w-full rounded-full bg-[#F2B632] py-2.5 text-[14px] font-bold text-[#075664] transition-colors hover:bg-[#e5a825] cursor-pointer"
              >
                {sidebarT("apply")}
              </button>
            </div>
          )}
        </div>

        {/* 4. Search */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="trips-filter-search"
            className="flex items-center gap-1.5 text-[13px] font-semibold text-[#075664]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Trips/svg%20(3).svg"
              alt=""
              aria-hidden="true"
              className="size-3.5 shrink-0"
            />
            <span>{toolbarT("searchLabel")}</span>
          </label>
          <div className="relative">
            <input
              id="trips-filter-search"
              type="text"
              aria-label={toolbarT("searchLabel")}
              placeholder={toolbarT("searchPlaceholder")}
              value={searchItem}
              onChange={(e) => setSearchItem(e.target.value)}
              className="h-[44px] w-full rounded-full border border-[#888888]/60 bg-white pl-4 pr-9 text-[14px] text-[#075664] outline-none transition-colors placeholder:text-[#888888] focus:border-[#075664]"
            />
            {searchItem && (
              <button
                type="button"
                onClick={() => setSearchItem("")}
                aria-label={toolbarT("clearSearch")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#888888] hover:text-[#075664] cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Clear All Filters Link */}
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={onClearFilters}
          disabled={!hasActiveFilters}
          className="text-[13px] font-semibold text-[#075664] transition-colors hover:text-[#087D89] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          {sidebarT("clearAll")}
        </button>
      </div>
    </div>
  );
}
