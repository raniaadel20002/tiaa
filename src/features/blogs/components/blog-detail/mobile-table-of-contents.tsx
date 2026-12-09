"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useTranslations } from "next-intl";
import type { BlogSection } from "@/src/features/admin/blogs/types";

interface MobileTableOfContentsProps {
  sections: BlogSection[];
}

export function MobileTableOfContents({ sections }: MobileTableOfContentsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("BlogDetail.toc");

  const scrollToSection = (sectionId: number) => {
    const element = document.getElementById(`section-${sectionId}`);
    if (element) {
      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
      setIsOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false);
  };

  if (!sections || sections.length === 0) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#dfe9e6] bg-white shadow-xs">
      {/* Header Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full cursor-pointer items-center justify-between p-4 text-left transition-colors hover:bg-[#f0f6f3]"
      >
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
          {t("title")}
        </span>
        {isOpen ? (
          <ChevronUp className="text-[var(--color-ocean)]" size={18} />
        ) : (
          <ChevronDown className="text-[var(--color-muted)]" size={18} />
        )}
      </button>

      {/* Dropdown Content */}
      {isOpen && (
        <nav className="border-t border-[#dfe9e6] bg-[#f7fbfd] p-4">
          <ul className="space-y-2">
            <li>
              <button
                onClick={scrollToTop}
                className="w-full cursor-pointer text-left text-xs sm:text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-ocean)]"
              >
                {t("intro")}
              </button>
            </li>

            {sections.map((section, idx) => (
              <li key={section.id}>
                <button
                  onClick={() => scrollToSection(section.id)}
                  className="w-full cursor-pointer text-left text-xs sm:text-sm text-[var(--color-muted)] hover:text-[var(--color-ocean)]"
                >
                  <span className="mr-1.5 text-[var(--color-muted)]">{idx + 1}.</span>
                  {section.title.replace(/^\d+\.\s*/, "")}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
