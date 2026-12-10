import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";

interface TripHeaderProps {
  tripName: string;
  destinationName?: string;
}

export function TripHeader({
  tripName,
  destinationName = "Hurghada",
}: TripHeaderProps) {
  const t = useTranslations("TripsPage.single.header");

  return (
    <nav
      className="mx-auto w-full max-w-[1392px] px-5 pt-6 pb-4 sm:px-8 lg:px-12"
      aria-label={t("ariaLabel")}
    >
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[13px] sm:text-[14px]">
        <Link
          href="/trips"
          className="shrink-0 text-[#000000] transition-colors hover:text-[#075664]"
        >
          {t("tours")}
        </Link>

        <ChevronRight
          size={14}
          strokeWidth={2}
          className="shrink-0 text-[#888888]"
          aria-hidden="true"
        />

        <Link
          href={`/trips?destination=${encodeURIComponent(destinationName.toLowerCase())}`}
          className="shrink-0 whitespace-nowrap text-[#000000] transition-colors hover:text-[#075664]"
        >
          {destinationName}
        </Link>

        <ChevronRight
          size={14}
          strokeWidth={2}
          className="shrink-0 text-[#888888]"
          aria-hidden="true"
        />

        <span className="truncate font-semibold text-[#075664]">
          {tripName}
        </span>
      </div>
    </nav>
  );
}
