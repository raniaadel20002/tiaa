"use client";

import { Maximize2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { AppImage } from "@/src/shared/components/app-image";
import type { GalleryImage } from "@/src/features/gallery/types/gallery";
import { useSiteSetting } from "@/src/shared/components/site-settings-provider";

interface GalleryCardProps {
  image: GalleryImage;
  onExpand: (image: GalleryImage) => void;
}

export function GalleryCard({ image, onExpand }: GalleryCardProps) {
  const t = useTranslations("GalleryPage.card");
  const brandName = useSiteSetting("site.brand.name");

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={t("viewPhotoMoment", { id: image.id })}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onExpand(image);
        }
      }}
      onClick={() => onExpand(image)}
      className="group relative cursor-pointer overflow-hidden rounded-[22px] bg-[#dfe9e6] shadow-[0_8px_24px_rgba(7,86,100,0.06)] transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-square w-full overflow-hidden">
        <AppImage
          src={image.imageUrl}
          alt={
            brandName
              ? t("imageAlt", { brand: brandName, id: image.id })
              : t("viewPhotoMoment", { id: image.id })
          }
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Top-Right Rounded-Square Expand Icon */}
        <div className="absolute top-3.5 right-3.5 flex size-8 items-center justify-center rounded-[8px] bg-white/95 text-[#075664] shadow-sm transition-colors group-hover:bg-[#075664] group-hover:text-white">
          <Maximize2 size={15} strokeWidth={2.2} />
        </div>
      </div>
    </div>
  );
}
