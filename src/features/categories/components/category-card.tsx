"use client";

import { ArrowRight } from "lucide-react";

import { Link } from "@/src/i18n/navigation";
import { AppImage } from "@/src/shared/components/app-image";
import type { TripType } from "@/src/features/categories/types/trip-type";

interface CategoryCardProps {
  tripType: TripType;
  subtitle?: string;
}

export function CategoryCard({
  tripType,
  subtitle = "Explore",
}: CategoryCardProps) {
  return (
    <Link
      href={`/trips?typeId=${tripType.id}`}
      className="group flex flex-col items-center text-center select-none"
    >
      {/* Square Image with 25.33px Border Radius */}
      <div className="relative aspect-square w-full overflow-hidden rounded-[25.33px] bg-[#dfe9e6]">
        <AppImage
          src={tripType.imageUrl}
          alt={tripType.name.trim()}
          fill
          sizes="(max-width: 640px) 196px, (max-width: 1024px) 224px, 20vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {/* Title & Action Link Below Image */}
      <h3 className="font-heading mt-4 text-[16px] sm:text-[19px] lg:text-[19px] font-semibold leading-[1.25] text-[#075664] line-clamp-1">
        {tripType.name.trim()}
      </h3>

      <span className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-[14px] font-semibold text-[#087D89] transition-colors group-hover:text-[#075664]">
        <span>{subtitle}</span>
        <ArrowRight
          size={14}
          strokeWidth={2}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
