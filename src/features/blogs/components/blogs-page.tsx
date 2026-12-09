"use client";

import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { BlogsGrid } from "./blogs-grid";
import { BlogsHero } from "./blogs-hero";

export function BlogsPage() {
  const t = useTranslations("BlogsPage");

  return (
    <div className="min-h-screen bg-[#F6F7F3]">
      <BlogsHero />

      <main className="mx-auto w-full max-w-[1392px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        {/* Centered Breadcrumb */}
        <nav
          aria-label={t("breadcrumb.ariaLabel")}
          className="mb-7 sm:mb-9 flex items-center justify-center gap-1.5 text-[13px] sm:text-[14px]"
        >
          <Link
            href="/"
            className="text-[#888888] transition-colors hover:text-[#075664]"
          >
            {t("breadcrumb.home")}
          </Link>
          <ChevronRight
            size={14}
            strokeWidth={2}
            className="text-[#888888]"
            aria-hidden="true"
          />
          <span className="font-semibold text-[#075664]">
            {t("breadcrumb.blogs")}
          </span>
        </nav>

        {/* Search, Tags & Blog Cards Grid */}
        <BlogsGrid />
      </main>
    </div>
  );
}
