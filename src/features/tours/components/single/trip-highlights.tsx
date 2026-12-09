"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useTranslations } from "next-intl";

interface TripHighlightsProps {
  highlights: string[];
  isOpen: boolean;
  onToggle: () => void;
}

export function TripHighlights({
  highlights,
  isOpen,
  onToggle,
}: TripHighlightsProps) {
  const t = useTranslations("TripsPage.single");
  const parsedHighlights = highlights
    .flatMap((item) => item.split("•"))
    .map((item) => item.trim())
    .filter(Boolean);

  if (!parsedHighlights.length) return null;

  return (
    <div className="rounded-[18px] border border-[#087D89]/40 bg-white">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Trips/tripdetails/group-badge%20(1).svg"
            alt=""
            aria-hidden="true"
            className="size-10 shrink-0"
          />
          <div className="min-w-0">
            <h3 className="font-heading text-[16px] sm:text-[17px] font-bold text-[#075664]">
              {t("highlightsTitle")}
            </h3>
            <p className="mt-0.5 text-[12px] sm:text-[13px] text-[#087D89]">
              {t("highlightsSubtitle")}
            </p>
          </div>
        </div>

        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#8ED5D6] text-[#075664]">
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>

      {isOpen && (
        <div className="flex flex-col gap-2.5 px-4 pb-5 sm:px-5">
          {parsedHighlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-[12px] bg-[#F6F7F3] px-4 py-3"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#8ED5D6] text-[12px] font-bold text-[#075664]">
                {index + 1}
              </span>
              <span className="text-[14px] font-medium text-[#000000]">
                {highlight}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
