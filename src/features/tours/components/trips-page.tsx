"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { RevealOnView } from "@/src/components/reveal-on-view";
import { useTripsQuery } from "@/src/features/tours/api/get-trips";
import { TripsBreadcrumb } from "./trips-breadcrumb";
import { TripsGrid } from "./trips-grid";
import { TripsHero } from "./trips-hero";
import { TripsToolbar, type TripsFilterState } from "./trips-toolbar";

function getMinPrice(value: string | null) {
  if (!value) return undefined;

  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? price : undefined;
}

function getAvailableWeekday(dateValue: string | null) {
  if (!dateValue) return null;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateValue);
  if (!match) return null;

  const [, yearValue, monthValue, dayValue] = match;
  const year = Number(yearValue);
  const month = Number(monthValue);
  const day = Number(dayValue);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  const tomorrow = new Date();
  tomorrow.setHours(0, 0, 0, 0);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (date < tomorrow) return null;

  return [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ][date.getDay()];
}

export function TripsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const searchParams = useSearchParams();
  const t = useTranslations("TripsPage");

  const destParam = searchParams.get("destinationId");
  const typeParam = searchParams.get("typeId") || searchParams.get("tripTypeId");
  const minPriceParam = searchParams.get("minPrice");
  const selectedWeekday = getAvailableWeekday(searchParams.get("date"));

  const initialDestinationId = destParam ? Number(destParam) : undefined;
  const initialTypeId = typeParam ? Number(typeParam) : undefined;
  const initialMinPrice = getMinPrice(minPriceParam);

  const searchParamsKey = searchParams.toString();
  const [prevSearchParamsKey, setPrevSearchParamsKey] = useState(searchParamsKey);

  const [filters, setFilters] = useState<TripsFilterState>({
    destinationId: initialDestinationId,
    minPrice: initialMinPrice,
    typeId: initialTypeId,
  });

  if (searchParamsKey !== prevSearchParamsKey) {
    setPrevSearchParamsKey(searchParamsKey);
    const destId = searchParams.get("destinationId");
    const typeId = searchParams.get("typeId") || searchParams.get("tripTypeId");
    const minPrice = getMinPrice(searchParams.get("minPrice"));
    setFilters((prev) => ({
      ...prev,
      destinationId: destId ? Number(destId) : undefined,
      minPrice,
      typeId: typeId ? Number(typeId) : undefined,
    }));
    setCurrentPage(1);
  }

  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setFilters((prev) => ({ ...prev, searchItem: searchInput || undefined }));
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchInput]);

  const handleSetFilters: React.Dispatch<
    React.SetStateAction<TripsFilterState>
  > = (updater) => {
    setFilters(updater);
    setCurrentPage(1);
  };

  const { data, isLoading, error } = useTripsQuery({
    destinationId: filters.destinationId,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    typeId: filters.typeId,
    searchItem: filters.searchItem,
    pageSize: 50,
  });

  const trips = (data || []).filter((trip) =>
    selectedWeekday
      ? trip.availableDays.some(
          (day) => day.trim().toLowerCase() === selectedWeekday.toLowerCase(),
        )
      : true,
  );
  const pageSize = 12;
  const totalPages = Math.ceil(trips.length / pageSize);
  const paginatedTrips = trips.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const clearFilters = () => {
    setFilters({});
    setSearchInput("");
  };

  return (
    <div className="min-h-screen bg-[#F6F7F3]">
      <TripsHero />

      <main className="mx-auto w-full max-w-[1392px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <RevealOnView>
          <TripsBreadcrumb />
        </RevealOnView>

        <TripsToolbar
          filters={filters}
          setFilters={handleSetFilters}
          searchItem={searchInput}
          setSearchItem={setSearchInput}
          onClearFilters={clearFilters}
        />

        <TripsGrid
          trips={paginatedTrips}
          isLoading={isLoading}
          error={error}
          onResetFilters={clearFilters}
        />

        {/* Pagination */}
        {!isLoading && !error && trips.length > 0 && totalPages > 1 && (
          <RevealOnView delay={0.06}>
            <div className="mt-12 flex items-center justify-center gap-2 pt-4">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 380, behavior: "smooth" });
                }}
                aria-label={t("pagination.previous")}
                disabled={currentPage === 1}
                className="flex size-10 items-center justify-center rounded-full border border-[#888888]/50 bg-white text-[#075664] transition-colors hover:border-[#075664] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {[...Array(totalPages)].map((_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 380, behavior: "smooth" });
                      }}
                      aria-label={t("pagination.goToPage", { page })}
                      className={`flex size-10 items-center justify-center rounded-full text-[13px] font-bold transition-all cursor-pointer ${
                        currentPage === page
                          ? "bg-[#075664] text-white"
                          : "border border-[#888888]/50 bg-white text-[#075664] hover:border-[#075664]"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 380, behavior: "smooth" });
                }}
                aria-label={t("pagination.next")}
                disabled={currentPage === totalPages}
                className="flex size-10 items-center justify-center rounded-full border border-[#888888]/50 bg-white text-[#075664] transition-colors hover:border-[#075664] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </RevealOnView>
        )}
      </main>
    </div>
  );
}
