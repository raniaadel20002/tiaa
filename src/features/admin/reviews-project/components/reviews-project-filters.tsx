import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";

type ReviewsProjectFiltersProps = {
  rating: number | undefined;
  search: string;
  onRatingChange: (rating: number | undefined) => void;
  onSearchChange: (search: string) => void;
  onClear: () => void;
};

export function ReviewsProjectFilters({
  rating,
  search,
  onRatingChange,
  onSearchChange,
  onClear,
}: ReviewsProjectFiltersProps) {
  const [localSearch, setLocalSearch] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(localSearch);
    }, 300);

    return () => clearTimeout(timer);
  }, [localSearch, onSearchChange]);

  const hasFilters = rating !== undefined || search.trim() !== "";

  return (
    <div className="border-b border-black/5 p-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
          <input
            type="text"
            placeholder="Search by name, email, or comment..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="h-11 w-full rounded-lg border border-black/10 bg-white pl-10 pr-4 text-sm text-[var(--color-deep-ocean)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[var(--color-ocean)] focus:ring-4 focus:ring-[rgba(0,105,147,0.12)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-semibold text-[var(--color-muted)]">Rating</span>
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => onRatingChange(undefined)}
              className={`h-9 rounded-lg px-3 text-sm font-bold transition ${
                rating === undefined
                  ? "bg-[var(--color-ocean)] text-white"
                  : "border border-black/10 text-[var(--color-muted)] hover:border-[var(--color-ocean)] hover:text-[var(--color-deep-ocean)]"
              }`}
            >
              All
            </button>
            {[5, 4, 3, 2, 1].map((star) => (
              <button
                key={star}
                onClick={() => onRatingChange(star)}
                className={`h-9 rounded-lg px-3 text-sm font-bold transition ${
                  rating === star
                    ? "bg-[var(--color-ocean)] text-white"
                    : "border border-black/10 text-[var(--color-muted)] hover:border-[var(--color-ocean)] hover:text-[var(--color-deep-ocean)]"
                }`}
              >
                {star}★
              </button>
            ))}
          </div>
        </div>

        {/* Clear filters */}
        {hasFilters && (
          <button
            onClick={onClear}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-black/10 px-3 text-sm font-bold text-[var(--color-muted)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-deep-ocean)]"
          >
            <X className="h-4 w-4" />
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
