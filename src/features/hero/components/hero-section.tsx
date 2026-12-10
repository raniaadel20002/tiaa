"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Link } from "@/src/i18n/navigation";
import { RevealOnView } from "@/src/components/reveal-on-view";
import { useHeroImagesQuery } from "@/src/features/hero/api/get-hero-images";

export function HeroSection() {
  const t = useTranslations("Hero");
  const { data: heroImages, isLoading } = useHeroImagesQuery();
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = heroImages && heroImages.length > 0 ? heroImages : null;
  const isSlideshow = images && images.length > 1;

  // Auto-advance slideshow with 6.5 second interval
  useEffect(() => {
    if (!isSlideshow) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change image every 6.5 seconds

    return () => clearInterval(interval);
  }, [isSlideshow, images?.length]);

  const handleIndicatorClick = (index: number) => {
    if (index === currentIndex) return;
    setCurrentIndex(index);
  };

  const currentImage = images?.[currentIndex];
  const fallbackImage = "/Home/hero/Hero.png";

  // Use backend title/description if available, otherwise fall back to translations
  const heroTitle = currentImage?.title || `${t("titlePart1")} ${t("titlePart2")}`;
  const heroDescription = currentImage?.description || t("description");

  return (
    <section
      aria-label={t("ariaLabel")}
      className="relative w-full overflow-hidden bg-[#ECF6F7]"
    >
      {/* Desktop Full-Bleed Background Image Container - Fixed Height */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="absolute inset-0">
          <AnimatePresence mode="popLayout" initial={false}>
            {!isLoading && currentImage ? (
              <motion.div
                key={currentImage.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.2,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="absolute inset-0"
              >
                <Image
                  src={currentImage.imageUrl}
                  alt={currentImage.title || t("imageAlt")}
                  fill
                  priority
                  unoptimized
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </motion.div>
            ) : (
              <div className="absolute inset-0">
                <Image
                  src={fallbackImage}
                  alt={t("imageAlt")}
                  fill
                  priority
                  unoptimized
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            )}
          </AnimatePresence>
        </div>
        {/* Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(90deg, rgba(237,243,242,0.97) 0%, rgba(237,243,242,0.75) 36%, rgba(237,243,242,0.03) 66%, rgba(237,243,242,0) 100%)",
          }}
        />
      </div>

      {/* Hero Copy Container - Balanced Medium Height with Intentional Overlap */}
      <div className="relative z-10 mx-auto w-full max-w-[1392px] px-5 sm:px-8 lg:px-12 pt-[110px] sm:pt-[120px] pb-6 lg:pt-[150px] xl:pt-[160px] lg:pb-[200px]">
        <RevealOnView direction="left">
          {/* Eyebrow - Always hardcoded from translations */}
          <div className="flex items-center gap-3 text-[14px] sm:text-[15px] lg:text-[17px] xl:text-[19px] font-bold uppercase tracking-[0.06em] text-[#075664]">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-10 rounded-full bg-[#F2B632]"
            />
            <span className="font-sans font-bold">{t("eyebrow")}</span>
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-10 rounded-full bg-[#F2B632]"
            />
          </div>

          {/* Main Heading - From backend if available, otherwise translations */}
          {/* Fixed height container to prevent layout shift */}
          <div className="mt-3 sm:mt-4 min-h-[75px] sm:min-h-[90px] lg:min-h-[145px] xl:min-h-[160px]">
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentImage?.id || "fallback-title"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  duration: 0.8,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="font-heading max-w-[700px] text-[32px] sm:text-[40px] lg:text-[64px] xl:text-[72px] font-bold leading-[1.09] tracking-[-0.02em] text-[#075664]"
              >
                {heroTitle}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Subtitle - From backend if available, otherwise translations */}
          {/* Fixed height container to prevent layout shift */}
          <div className="mt-3 sm:mt-4 min-h-[62px] sm:min-h-[72px] lg:min-h-[100px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentImage?.id || "fallback-desc"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  duration: 0.8,
                  delay: 0.1,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="font-sans font-medium max-w-[480px] text-[13px] sm:text-[16.5px] lg:text-[21px] leading-[1.55] text-[#075664]"
              >
                {heroDescription}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Primary CTA - Always hardcoded from translations */}
          <div className="mt-6 sm:mt-7">
            <Link
              href="/trips"
              className="font-sans inline-flex items-center justify-center gap-3 rounded-full bg-[#F2B632] px-7 py-3.5 sm:px-8 sm:py-4 text-[13px] sm:text-[15.5px] font-bold text-[#075664] transition-all hover:bg-[#e5a825] hover:-translate-y-0.5 active:scale-98"
            >
              <span>{t("ctaExplore")}</span>
              <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </RevealOnView>
      </div>

      {/* Mobile & Tablet Hero Image below copy - Fixed Height Container */}
      <div className="relative h-[360px] sm:h-[440px] w-full lg:hidden overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          {!isLoading && currentImage ? (
            <motion.div
              key={currentImage.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.2,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="absolute inset-0"
            >
              <Image
                src={currentImage.imageUrl}
                alt={currentImage.title || t("imageAlt")}
                fill
                priority
                unoptimized
                sizes="100vw"
                className="object-cover object-[62%_center]"
              />
            </motion.div>
          ) : (
            <div className="absolute inset-0">
              <Image
                src={fallbackImage}
                alt={t("imageAlt")}
                fill
                priority
                unoptimized
                sizes="100vw"
                className="object-cover object-[62%_center]"
              />
            </div>
          )}
        </AnimatePresence>
        {/* Smooth top fade blending image into #ECF6F7 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#ECF6F7] via-[#ECF6F7]/80 to-transparent z-10"
        />
        
        {/* Slideshow Indicators - Mobile/Tablet */}
        {isSlideshow && (
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {images.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => handleIndicatorClick(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-[#F2B632]"
                    : "bg-white/50 hover:bg-white/80"
                }`}
                animate={{
                  width: index === currentIndex ? 32 : 8,
                }}
                transition={{
                  duration: 0.4,
                  ease: [0.4, 0, 0.2, 1],
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Slideshow Indicators - Desktop only */}
      {isSlideshow && (
        <div className="absolute bottom-[130px] left-1/2 z-20 hidden -translate-x-1/2 gap-2 lg:flex">
          {images.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => handleIndicatorClick(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-[#F2B632]"
                  : "bg-white/50 hover:bg-white/80"
              }`}
              animate={{
                width: index === currentIndex ? 32 : 8,
              }}
              transition={{
                duration: 0.4,
                ease: [0.4, 0, 0.2, 1],
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Bottom Wave Curve - Intentional Overlap with Content */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/Home/hero/line.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 block h-[110px] sm:h-[140px] lg:h-auto w-full object-cover object-left-bottom lg:object-bottom select-none"
      />
    </section>
  );
}
