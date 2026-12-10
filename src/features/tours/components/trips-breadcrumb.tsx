"use client";

import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";

export function TripsBreadcrumb() {
  const t = useTranslations("TripsPage.breadcrumb");

  return (
    <nav
      aria-label={t("ariaLabel")}
      className="mb-7 sm:mb-9 flex items-center justify-center gap-1.5 text-[13px] sm:text-[14px]"
    >
      <Link
        href="/"
        className="text-[#000000] transition-colors hover:text-[#075664]"
      >
        {t("home")}
      </Link>
          <ChevronRight
            size={14}
            strokeWidth={2}
            className="text-[#000000]"
            aria-hidden="true"
          />
      <span className="font-semibold text-[#075664]">{t("explore")}</span>
    </nav>
  );
}
