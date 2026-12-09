"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import type { TripImage } from "@/src/features/tours/types/trip";
import { GalleryLightbox } from "@/src/features/gallery/components/gallery-lightbox";
import { AppImage, LogoPlaceholder } from "@/src/shared/components/app-image";

interface TripGalleryProps {
  images: TripImage[];
}

export function TripGallery({ images }: TripGalleryProps) {
  const t = useTranslations("TripsPage.single.gallery");
  const initialPrimary = images.find((img) => img.isPrimary) || images[0];
  const [activeImage] = useState<TripImage | undefined>(initialPrimary);
  const [lightboxImage, setLightboxImage] = useState<TripImage | null>(null);

  if (!images || images.length === 0 || !activeImage) {
    return (
      <div className="mb-8 flex h-[320px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[#dfe9e6] bg-white sm:h-[420px]">
        <LogoPlaceholder fill={false} className="size-full" />
      </div>
    );
  }

  const handleOpenLightbox = (img?: TripImage) => {
    setLightboxImage(img || activeImage);
  };

  const handleNextLightbox = () => {
    if (!lightboxImage) return;
    const currentIndex = images.findIndex((img) => img.id === lightboxImage.id);
    const nextIndex = (currentIndex + 1) % images.length;
    setLightboxImage(images[nextIndex]);
  };

  const handlePrevLightbox = () => {
    if (!lightboxImage) return;
    const currentIndex = images.findIndex((img) => img.id === lightboxImage.id);
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setLightboxImage(images[prevIndex]);
  };

  if (images.length === 1) {
    return (
      <>
        <div
          onClick={() => handleOpenLightbox(activeImage)}
          className="group relative mb-8 h-[300px] w-full cursor-zoom-in overflow-hidden rounded-[24px] bg-[#dfe9e6] sm:h-[400px] lg:h-[460px]"
        >
          <AppImage
            src={activeImage.imageUrl}
            alt={t("tripPhotoAlt")}
            fill
            priority
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 1392px) 100vw, 1392px"
          />
        </div>

        {lightboxImage && (
          <GalleryLightbox
            image={lightboxImage}
            images={images}
            onClose={() => setLightboxImage(null)}
            onNext={handleNextLightbox}
            onPrev={handlePrevLightbox}
          />
        )}
      </>
    );
  }

  const sideImages = images.filter((img) => img.id !== activeImage.id).slice(0, 4);
  const remainingCount = Math.max(0, images.length - 5);

  return (
    <>
      <div className="mb-8 grid grid-cols-1 gap-3 sm:gap-4 lg:h-[450px] lg:grid-cols-[1.45fr_1fr]">
        {/* Left Main Featured Image */}
        <div
          onClick={() => handleOpenLightbox(activeImage)}
          className="group relative h-[280px] w-full cursor-zoom-in overflow-hidden rounded-[24px] bg-[#dfe9e6] sm:h-[380px] lg:h-full"
          title={t("clickToView")}
        >
          <AppImage
            src={activeImage.imageUrl}
            alt={t("featuredPhotoAlt")}
            fill
            priority
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
        </div>

        {/* Right 2x2 Thumbnails Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:h-full lg:grid-rows-2">
          {sideImages.map((img, index) => {
            const isLast = index === 3 && remainingCount > 0;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => handleOpenLightbox(img)}
                aria-label={t("viewPhoto", { number: index + 1 })}
                className="group relative h-[140px] sm:h-[180px] lg:h-full w-full overflow-hidden rounded-[20px] bg-[#dfe9e6] cursor-pointer"
              >
                <AppImage
                  src={img.imageUrl}
                  alt={t("thumbnailAlt", { number: index + 1 })}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 22vw"
                />
                {isLast && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/45 text-lg font-bold text-white backdrop-blur-[1px]">
                    +{remainingCount}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {lightboxImage && (
        <GalleryLightbox
          image={lightboxImage}
          images={images}
          onClose={() => setLightboxImage(null)}
          onNext={handleNextLightbox}
          onPrev={handlePrevLightbox}
        />
      )}
    </>
  );
}
