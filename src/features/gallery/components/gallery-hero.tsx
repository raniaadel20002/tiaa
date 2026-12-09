"use client";

import Image from "next/image";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function GalleryHero() {
  const t = useTranslations("GalleryPage.hero");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative h-[340px] w-full overflow-hidden bg-[#F6F7F3] sm:h-[400px] lg:h-[460px]">
      <Image
        src="/Gallary/hero.png"
        alt={t("imageAlt")}
        fill
        priority
        unoptimized
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Subtle left readability fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F6F7F3]/85 via-[#F6F7F3]/35 to-transparent sm:from-[#F6F7F3]/50 sm:via-transparent"
      />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1392px] flex-col justify-center px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="show"
          className="max-w-[600px] text-left"
        >
          {/* Eyebrow */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#075664]"
          >
            <span
              aria-hidden="true"
              className="h-[1.5px] w-7 sm:w-9 rounded-full bg-[#F2B632]"
            />
            <span>{t("eyebrow")}</span>
            <span
              aria-hidden="true"
              className="h-[1.5px] w-7 sm:w-9 rounded-full bg-[#F2B632]"
            />
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-heading mt-3 text-[32px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.1] tracking-[-0.02em] text-[#075664]"
          >
            {t("title")}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mt-3.5 max-w-[490px] text-[15px] sm:text-[17px] leading-[1.5] text-[#075664]"
          >
            {t("subtitle")}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
