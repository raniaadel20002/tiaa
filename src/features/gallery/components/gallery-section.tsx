"use client";

import { Camera, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { useGalleryImagesQuery } from "@/src/features/gallery/api/get-gallery-images";
import { GalleryGrid } from "@/src/features/gallery/components/gallery-grid";
import { GalleryHero } from "@/src/features/gallery/components/gallery-hero";

function GallerySkeleton() {
  return (
    <div className="mb-16">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-square animate-pulse rounded-[22px] bg-[#dfe9e6]"
          />
        ))}
      </div>
    </div>
  );
}

export function GallerySection() {
  const { data: images, isLoading, isError } = useGalleryImagesQuery();
  const t = useTranslations("GalleryPage");

  return (
    <div className="min-h-screen bg-[#F6F7F3]">
      <GalleryHero />

      <main className="mx-auto w-full max-w-[1392px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        {/* Centered Breadcrumb */}
        <nav
          aria-label={t("breadcrumb.ariaLabel")}
          className="mb-8 sm:mb-10 flex items-center justify-center gap-1.5 text-[13px] sm:text-[14px]"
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
            {t("breadcrumb.gallery")}
          </span>
        </nav>

        {isLoading && (
          <div role="status" aria-label={t("states.loading")}>
            <GallerySkeleton />
          </div>
        )}

        {isError && (
          <div className="rounded-[22px] border border-red-100 bg-white p-12 text-center shadow-xs">
            <p className="text-base font-bold text-red-600">
              {t("states.error")}
            </p>
          </div>
        )}

        {images && images.length > 0 && <GalleryGrid images={images} />}

        {images && images.length === 0 && !isLoading && !isError && (
          <div className="mx-auto flex max-w-[540px] flex-col items-center rounded-[22px] border border-[#dfe9e6] bg-white px-6 py-14 text-center shadow-[0_12px_36px_rgba(7,86,100,0.06)]">
            <span className="mb-4 grid size-14 place-items-center rounded-full bg-[#F6F7F3] text-[#075664]">
              <Camera size={26} strokeWidth={1.9} />
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#075664]">
              {t("states.empty")}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#888888]">
              {t("states.emptyDescription")}
            </p>
            <Link
              href="/trips"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F2B632] px-7 py-3 text-sm font-bold text-[#075664] transition-colors hover:bg-[#e5a825]"
            >
              <span>{t("states.exploreTours")}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
