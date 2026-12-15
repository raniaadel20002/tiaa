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

export function BlogsHero() {
  const t = useTranslations("BlogsPage.hero");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative h-[440px] w-full overflow-hidden bg-[#F6F7F3] sm:h-[400px] lg:h-[460px]">
      <Image
        src="/Blogs/hero.png"
        alt={t("imageAlt")}
        fill
        priority
        unoptimized
className="object-cover object-[65%_center] sm:object-center"
        sizes="100vw"
      />

            <div
        aria-hidden="true"
className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F6F7F3]/85 from-0% via-[#F6F7F3]/35 via-35% to-transparent to-65% lg:hidden"
      />

      <div className="absolute inset-0 lg:bg-[linear-gradient(90deg,rgba(237,243,242,0.97)_0%,rgba(237,243,242,0.75)_36%,rgba(237,243,242,0.03)_66%,rgba(237,243,242,0)_100%)]" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1392px] flex-col items-center justify-center px-5 sm:px-8 lg:px-12 pt-0 -translate-y-25 sm:translate-y-0 sm:items-start">
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="show"
          className="w-full max-w-[600px] text-center sm:text-left"
        >
          {/* Eyebrow */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center sm:justify-start gap-3 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#075664]"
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
            className="font-heading mt-3 text-[20px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.1] tracking-[-0.02em] text-[#075664]"
          >
            {t("title")}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mt-3.5 max-w-[490px] text-[16px] sm:text-[17px] leading-[1.5] text-[#075664]"
          >
            {t("subtitle")}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
