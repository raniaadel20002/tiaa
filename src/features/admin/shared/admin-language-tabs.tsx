"use client";

import {
  adminLanguageOptions,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";

type AdminLanguageTabsProps = {
  activeLanguage: AdminContentLanguage;
  onChange: (language: AdminContentLanguage) => void;
  hasContent?: (language: AdminContentLanguage) => boolean;
};

export function AdminLanguageTabs({
  activeLanguage,
  onChange,
  hasContent,
}: AdminLanguageTabsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#dfe9e6] bg-[#fdfcf9] p-2">
      <div className="flex flex-wrap items-center gap-1.5">
        {adminLanguageOptions.map((option) => {
          const isActive = option.value === activeLanguage;
          const filled = hasContent ? hasContent(option.value) : false;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                isActive
                  ? "bg-[#075c61] text-white shadow-xs"
                  : "bg-white text-[#123739] border border-[#dfe9e6] hover:border-[#075c61]"
              }`}
            >
              <span>{option.displayCode}</span>
              <span className={isActive ? "text-white/80 font-medium" : "text-[#607476] font-medium"}>
                {option.label}
              </span>
              {filled ? (
                <span
                  className={`size-1.5 rounded-full ${
                    isActive ? "bg-[#efa153]" : "bg-[#075c61]"
                  }`}
                />
              ) : null}
            </button>
          );
        })}
      </div>
      <span className="px-1.5 text-[11px] font-medium text-[#607476]">
        Empty FR/DE fields fall back to EN
      </span>
    </div>
  );
}
