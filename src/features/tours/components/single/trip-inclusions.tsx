"use client";

import { Check, ChevronDown, ChevronUp, X } from "lucide-react";
import { useTranslations } from "next-intl";

interface TripInclusionsProps {
  includes: string[];
  excludes: string[];
  isOpen: boolean;
  onToggle: () => void;
}

export function TripInclusions({
  includes,
  excludes,
  isOpen,
  onToggle,
}: TripInclusionsProps) {
  const t = useTranslations("TripsPage.single.inclusions");
  const parsedIncludes = includes
    .flatMap((item) => item.split("•"))
    .map((item) => item.trim())
    .filter(Boolean);

  const parsedExcludes = excludes
    .flatMap((item) => item.split("•"))
    .map((item) => item.trim())
    .filter(Boolean);

  if (!parsedIncludes.length && !parsedExcludes.length) return null;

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
            src="/Trips/tripdetails/What%E2%80%99s%20Included%20%26%20Excluded%20icon.svg"
            alt=""
            aria-hidden="true"
            className="size-10 shrink-0"
          />
          <div className="min-w-0">
            <h3 className="font-heading text-[16px] sm:text-[17px] font-bold text-[#075664]">
              {t("title")}
            </h3>
            <p className="mt-0.5 text-[12px] sm:text-[13px] text-[#087D89]">
              {t("subtitle")}
            </p>
          </div>
        </div>

        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#8ED5D6] text-[#075664]">
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>

      {isOpen && (
        <div className="px-4 pb-5 sm:px-5">
          {/* Included */}
          {parsedIncludes.length > 0 && (
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#075664] text-white">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <span className="font-heading text-[16px] font-bold text-[#075664]">
                  {t("included")}
                </span>
              </div>

              <ul className="flex flex-col gap-2.5">
                {parsedIncludes.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-[12px] bg-[#F6F7F3] px-4 py-3"
                  >
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#8ED5D6] text-[#075664]">
                      <Check size={12} strokeWidth={2.8} />
                    </span>
                    <span className="text-[14px] text-[#000000]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {parsedIncludes.length > 0 && parsedExcludes.length > 0 && (
            <div className="my-5 border-t border-[#8ED5D6]/60" />
          )}

          {/* Not Included */}
          {parsedExcludes.length > 0 && (
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F2B632] text-[#075664]">
                  <X size={14} strokeWidth={2.5} />
                </span>
                <span className="font-heading text-[16px] font-bold text-[#075664]">
                  {t("notIncluded")}
                </span>
              </div>

              <ul className="flex flex-col gap-2.5">
                {parsedExcludes.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-[12px] bg-[#F6F7F3] px-4 py-3"
                  >
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#F2B632] text-[#075664]">
                      <X size={12} strokeWidth={2.8} />
                    </span>
                    <span className="text-[14px] text-[#000000]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
