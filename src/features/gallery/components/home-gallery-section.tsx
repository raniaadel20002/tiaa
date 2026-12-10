"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Camera } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { AppImage } from "@/src/shared/components/app-image";
import { useGalleryImagesQuery } from "@/src/features/gallery/api/get-gallery-images";
import { Link } from "@/src/i18n/navigation";

interface StackSlot {
  offset: number;
  className: string;
}

const DESKTOP_STACK_SLOTS: StackSlot[] = [
  {
    offset: -2,
    className:
      "z-10 -translate-x-[270px] xl:-translate-x-[340px] -rotate-[12deg] scale-[0.78]",
  },
  {
    offset: 2,
    className:
      "z-10 translate-x-[270px] xl:translate-x-[340px] rotate-[12deg] scale-[0.78]",
  },
  {
    offset: -1,
    className:
      "z-20 -translate-x-[155px] xl:-translate-x-[195px] -rotate-[6deg] scale-[0.88]",
  },
  {
    offset: 1,
    className:
      "z-20 translate-x-[155px] xl:translate-x-[195px] rotate-[6deg] scale-[0.88]",
  },
  {
    offset: 0,
    className: "z-30 translate-x-0 rotate-0 scale-100",
  },
];

export function HomeGallerySection() {
  const { data: galleryImages, isLoading } = useGalleryImagesQuery(undefined, 15);
  const t = useTranslations("Gallery");
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [maxDrag, setMaxDrag] = useState(0);
  const mobileViewportRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const images = galleryImages ?? [];
  const total = images.length;

  useEffect(() => {
    const viewport = mobileViewportRef.current;
    const track = mobileTrackRef.current;
    if (!viewport || !track) return;

    const updateBounds = () => {
      const nextMaxDrag = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxDrag(nextMaxDrag);
    };

    updateBounds();

    const observer = new ResizeObserver(updateBounds);
    observer.observe(viewport);
    observer.observe(track);

    return () => observer.disconnect();
  }, [total, isLoading]);

  useEffect(() => {
    if (modalIndex === null || total === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalIndex(null);
      if (e.key === "ArrowLeft") {
        setModalIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
      }
      if (e.key === "ArrowRight") {
        setModalIndex((prev) => (prev === null ? null : (prev + 1) % total));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalIndex, total]);

  const safeIndex = total > 0 ? activeIndex % total : 0;

  const stepGallery = (delta: number) => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const visibleSlots = DESKTOP_STACK_SLOTS.filter((slot) => {
    if (slot.offset === 0) return total >= 1;
    if (Math.abs(slot.offset) === 1) return total >= 3;
    return total >= 5;
  });

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative overflow-hidden bg-[#F6F7F3] py-[56px] sm:py-[72px] lg:py-[96px]"
    >
      <div className="relative mx-auto w-full max-w-[1392px]">
        {/* Top-Left Decorative Camera SVG (Desktop) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Home/Gallery/Frame.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute left-12 top-0 w-[130px] h-auto select-none"
        />

        {/* Top-Right Decorative Camera SVG (Mobile) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Home/Gallery/Frame.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none lg:hidden absolute right-2 sm:right-6 -top-3 w-[88px] sm:w-[105px] h-auto select-none"
        />

        {/* Centered Heading Block */}
        <div className="relative z-10 mx-auto max-w-[640px] px-5 sm:px-8 lg:px-12 text-center">
          <div className="flex items-center justify-center gap-3 text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.08em] text-[#075664]">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-10 rounded-full bg-[#F2B632]"
            />
            <span>{t("eyebrow")}</span>
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-10 rounded-full bg-[#F2B632]"
            />
          </div>

          <h2
            id="gallery-title"
            className="font-heading mt-3 text-[34px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.15] tracking-[-0.02em] text-[#075664]"
          >
            {t("title")}
          </h2>

          <p className="mx-auto mt-3 max-w-[540px] text-[15px] sm:text-[17px] leading-[1.5] text-[#000000]">
            {t("subtitle")}
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="mt-10 sm:mt-12 px-5 sm:px-8 lg:px-12">
            <div className="mx-auto h-[260px] sm:h-[340px] lg:h-[420px] max-w-[640px] animate-pulse rounded-[8px] border border-[#075664]/20 bg-white/70" />
          </div>
        )}

        {/* Empty State */}
        {!isLoading && total === 0 && (
          <div className="mx-auto mt-10 max-w-[540px] px-5">
            <div className="flex flex-col items-center rounded-[22px] border border-[#dfe9e6] bg-white px-6 py-14 text-center">
              <span className="mb-4 grid size-14 place-items-center rounded-full bg-[#f0f6f3] text-[#075664]">
                <Camera size={26} strokeWidth={1.9} />
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#075664]">
                {t("emptyTitle")}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#607476]">
                {t("emptyDescription")}
              </p>
              <Link
                href="/trips"
                className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#F2B632] px-7 py-3 text-sm font-bold text-[#075664] transition-colors hover:bg-[#e5a825]"
              >
                {t("exploreTours")}
              </Link>
            </div>
          </div>
        )}

        {/* Loaded Gallery */}
        {!isLoading && total > 0 && (
          <>
            {/* Desktop Fanned Polaroid Stack */}
            <div className="relative mt-12 hidden lg:flex items-center justify-between px-12">
              <button
                type="button"
                onClick={() => stepGallery(-1)}
                aria-label={t("previousPhotograph")}
                disabled={total <= 1}
                className="relative z-40 grid size-12 shrink-0 place-items-center rounded-full border border-[#075664] bg-transparent text-[#075664] transition-colors hover:bg-[#075664] hover:text-white disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft size={20} strokeWidth={1.8} />
              </button>

              <div
                className="relative mx-auto flex h-[430px] xl:h-[470px] w-full max-w-[1040px] items-center justify-center"
                role="region"
                aria-label={t("journalAriaLabel")}
              >
                {visibleSlots.map((slot) => {
                  const idx = (safeIndex + slot.offset + total) % total;
                  const image = images[idx];
                  const isActive = slot.offset === 0;

                  return (
                    <button
                      key={`${slot.offset}-${image.id}`}
                      type="button"
                      onClick={() =>
                        isActive ? setModalIndex(idx) : stepGallery(slot.offset)
                      }
                      aria-label={
                        isActive ? t("viewFullImage") : t("photoAlt", { id: image.id })
                      }
                      className={`absolute w-[560px] xl:w-[640px] border border-[#075664] bg-white p-3.5 pb-8 shadow-[0_14px_34px_rgba(7,86,100,0.12)] transition-all duration-500 ease-out cursor-pointer ${slot.className}`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#dfe9e6]">
                        <AppImage
                          src={image.imageUrl}
                          alt={t("photoAlt", { id: image.id })}
                          fill
                          sizes="640px"
                          priority={isActive}
                          className="object-cover"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => stepGallery(1)}
                aria-label={t("nextPhotograph")}
                disabled={total <= 1}
                className="relative z-40 grid size-12 shrink-0 place-items-center rounded-full border border-[#075664] bg-transparent text-[#075664] transition-colors hover:bg-[#075664] hover:text-white disabled:opacity-40 cursor-pointer"
              >
                <ArrowRight size={20} strokeWidth={1.8} />
              </button>
            </div>

            {/* Mobile & Tablet Horizontally Draggable Polaroid Track */}
            <div className="mt-10 lg:hidden">
              <div
                ref={mobileViewportRef}
                className="w-full overflow-hidden px-5 sm:px-8"
              >
                <motion.div
                  ref={mobileTrackRef}
                  drag={maxDrag > 0 ? "x" : false}
                  dragConstraints={{ left: -maxDrag, right: 0 }}
                  dragElastic={0.08}
                  onDragStart={() => {
                    isDraggingRef.current = true;
                  }}
                  onDragEnd={() => {
                    window.setTimeout(() => {
                      isDraggingRef.current = false;
                    }, 80);
                  }}
                  className={`flex w-max items-stretch gap-4 select-none ${
                    maxDrag > 0
                      ? "cursor-grab active:cursor-grabbing"
                      : "mx-auto"
                  }`}
                >
                  {images.map((image, idx) => (
                    <button
                      key={image.id}
                      type="button"
                      onClick={() => {
                        if (isDraggingRef.current) return;
                        setModalIndex(idx);
                      }}
                      aria-label={t("viewFullImage")}
                      className="w-[min(calc(100vw-40px),420px)] sm:w-[420px] shrink-0 border border-[#075664] bg-white p-3 pb-6 shadow-[0_10px_24px_rgba(7,86,100,0.1)] cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#dfe9e6]">
                        <AppImage
                          src={image.imageUrl}
                          alt={t("photoAlt", { id: image.id })}
                          fill
                          sizes="(max-width: 640px) 90vw, 420px"
                          priority={idx === 0}
                          className="pointer-events-none object-cover"
                        />
                      </div>
                    </button>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* View More Outline Pill CTA */}
            <div className="mt-7 lg:mt-10 flex justify-center px-5">
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center rounded-full border border-[#075664] bg-transparent px-12 sm:px-14 py-3 text-[15px] font-semibold text-[#075664] transition-colors hover:bg-[#075664] hover:text-white"
              >
                {t("viewMore")}
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Lightbox Modal Dialog */}
      {modalIndex !== null && total > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("tourInformation")}
          onClick={() => setModalIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03292d]/80 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[570px] overflow-auto rounded-[16px] bg-white text-[#075664] shadow-[0_20px_80px_rgba(0,0,0,0.33)]"
          >
            <button
              type="button"
              aria-label={t("closeDialog")}
              onClick={() => setModalIndex(null)}
              className="absolute right-3 top-3 z-10 grid size-[42px] place-items-center rounded-full border border-[#dfe9e6] bg-white text-[22px] leading-none text-[#075664] transition hover:bg-[#f0f6f3] cursor-pointer"
            >
              ×
            </button>

            <div className="relative h-[min(55vh,420px)] w-full bg-[#c2d8d0]">
              <AppImage
                src={images[modalIndex].imageUrl}
                alt={t("photoAlt", { id: images[modalIndex].id })}
                fill
                sizes="570px"
                className="object-cover"
              />
            </div>

            <div className="p-7">
              <h2 className="font-heading mb-5 text-[28px] font-bold leading-[1.16] text-[#075664]">
                {t("journalTitle")}
              </h2>

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setModalIndex((modalIndex - 1 + total) % total)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#075664] bg-transparent px-[18px] py-[11px] text-sm font-bold text-[#075664] transition-colors hover:bg-[#f0f6f3] cursor-pointer"
                >
                  ← {t("previous")}
                </button>

                <span className="text-sm font-medium text-[#888888] tabular-nums">
                  {modalIndex + 1} / {total}
                </span>

                <button
                  type="button"
                  onClick={() => setModalIndex((modalIndex + 1) % total)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#075664] px-[18px] py-[11px] text-sm font-bold text-white transition-colors hover:bg-[#087D89] cursor-pointer"
                >
                  {t("next")} →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
