"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

export function ContactHero() {
  const t = useTranslations("ContactPage.hero");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[340px] w-full items-center overflow-hidden bg-[#F6F7F3] sm:min-h-[400px] lg:min-h-[440px]">
      <Image
        src="/Contact/hero.png"
        alt={t("imageAlt")}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Soft left-to-right wash for legible dark teal typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F6F7F3] via-[#F6F7F3]/85 to-[#F6F7F3]/10"
      />
      {/* Subtle bottom blend into page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F6F7F3] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1392px] px-[18px] py-16 sm:px-[30px] sm:py-20 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#F2B632]" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#075664] sm:text-sm">
              {t("subtitle")}
            </span>
            <span className="h-[2px] w-7 bg-[#F2B632]" aria-hidden="true" />
          </div>

          <h1 className="font-heading mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#075664] sm:text-4xl lg:text-[48px]">
            {t("title")}
          </h1>

          <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-[#075664]/85 sm:text-base lg:text-[17px]">
            {t("description")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
