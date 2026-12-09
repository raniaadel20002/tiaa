"use client";

import { useTranslations } from "next-intl";
import type { BlogSection } from "@/src/features/admin/blogs/types";

interface TableOfContentsProps {
  sections: BlogSection[];
  activeSection: number | null;
}

export function TableOfContents({
  sections,
  activeSection,
}: TableOfContentsProps) {
  const t = useTranslations("BlogDetail.toc");

  const scrollToSection = (sectionId: number) => {
    const element = document.getElementById(`section-${sectionId}`);
    if (element) {
      const offset = 100;
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  if (!sections || sections.length === 0) {
    return null;
  }

  return (
    <div className="rounded-[20px] border border-[#087D89]/35 bg-white p-5">
      <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#087D89]">
        {t("title")}
      </h3>

      <nav aria-label="Table of Contents">
        <ul className="space-y-1.5">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <li key={section.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  className={`flex w-full items-start gap-2.5 rounded-[10px] px-3 py-2 text-left text-[13px] leading-snug transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#F6F7F3] font-bold text-[#075664]"
                      : "text-[#075664]/80 hover:bg-[#F6F7F3]/60 hover:text-[#075664]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                      isActive ? "bg-[#075664]" : "bg-[#8ED5D6]"
                    }`}
                  />
                  <span>{section.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
