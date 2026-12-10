"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { RevealOnView } from "@/src/components/reveal-on-view";

export function HeroSection() {
  const t = useTranslations("Hero");

  return (
    <section
      aria-label={t("ariaLabel")}
      className="relative w-full overflow-hidden bg-[#ECF6F7]"
    >
      {/* Desktop Full-Bleed Background Image */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <Image
          src="/Home/hero/Hero.png"
          alt={t("imageAlt")}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Hero Copy Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1392px] px-5 sm:px-8 lg:px-12 pt-[124px] sm:pt-[138px] pb-6 lg:pt-[180px] xl:pt-[180px] lg:pb-[240px]">
        <RevealOnView direction="left">
          {/* Eyebrow */}
          <div className="flex items-center gap-3  text-[15.95px] sm:text-[15.95px] lg:text-[18.95px] xl:text-[23.25px] font-bold uppercase tracking-[0.06em] text-[#075664]">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-11 rounded-full bg-[#F2B632]"
            />
            <span className="font-sans font-bold">{t("eyebrow")}</span>
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-11 rounded-full bg-[#F2B632]"
            />
          </div>

          {/* Main Heading */}
          <h1 className="font-heading mt-4 text-[35.07px] sm:text-[44.07px] lg:text-[74.07px] xl:text-[84.07px] font-bold leading-[1.09] tracking-[-0.02em] text-[#075664]">
            {t("titlePart1")}
            <br />
            {t("titlePart2")}
          </h1>

          {/* Subtitle */}
          <p className="font-sans font-medium mt-4 sm:mt-5 max-w-[480px] text-[13px] sm:text-[17.5px] lg:text-[23.25px] leading-[1.55] text-[#075664]">
            {t("description")}
          </p>

          {/* Primary CTA */}
          <div className="mt-6 sm:mt-8">
            <Link
              href="/trips"
              className=" font-sans inline-flex items-center justify-center gap-3 rounded-full bg-[#F2B632] px-7 py-3.5 sm:px-8 sm:py-4 text-[13px] sm:text-[15.5px] font-bold text-[#075664] transition-all hover:bg-[#e5a825] hover:-translate-y-0.5 active:scale-98"
            >
              <span>{t("ctaExplore")}</span>
              <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </RevealOnView>
      </div>

      {/* Mobile & Tablet Hero Image below copy */}
      <div className="relative h-[380px] sm:h-[460px] w-full lg:hidden">
        <Image
          src="/Home/hero/Hero.png"
          alt={t("imageAlt")}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[62%_center]"
        />
        {/* Smooth top fade blending image into #ECF6F7 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#ECF6F7] via-[#ECF6F7]/80 to-transparent"
        />
      </div>

      {/* Bottom Wave Curve */}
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
