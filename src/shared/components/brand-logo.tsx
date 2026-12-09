"use client";

import Image from "next/image";
import { Link } from "@/src/i18n/navigation";
import { useSiteSetting } from "@/src/shared/components/site-settings-provider";

interface BrandLogoProps {
  variant?: "light" | "dark";
  href?: string;
}

/**
 * Site emblem paired with the configured brand wordmark.
 */
export function BrandLogo({ variant = "light", href = "/" }: BrandLogoProps) {
  const isDark = variant === "dark";
  const brandName = useSiteSetting("site.brand.name");
  const brandTagline = useSiteSetting("site.brand.tagline");
  const accessibleName = [brandName, brandTagline].filter(Boolean).join(" — ");

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 whitespace-nowrap transition-transform hover:scale-[1.01] active:scale-98"
      aria-label={accessibleName || undefined}
    >
      <Image
        src="/logo-emblem.png"
        alt={brandName ?? ""}
        width={64}
        height={64}
        priority
        unoptimized
        className="size-13 sm:size-[58px] lg:size-[62px] shrink-0 object-contain"
      />

      <span className="flex flex-col leading-none">
        {brandName ? (
          <span
            className={`font-heading text-[22px] sm:text-[25px] font-extrabold tracking-[-0.055em] ${
              isDark ? "text-white" : "text-[#123739]"
            }`}
          >
            {brandName}
          </span>
        ) : null}
        {brandTagline ? (
          <span
            className={`mt-1 text-[9.5px] font-bold uppercase tracking-[0.24em] ${
              isDark ? "text-[#b6d0ca]" : "text-[#607476]"
            }`}
          >
            {brandTagline}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
