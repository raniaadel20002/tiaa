"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

export function ContactHero() {
  const t = useTranslations("ContactPage.hero");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[460px] w-full items-start overflow-hidden bg-[#F6F7F3] sm:min-h-[540px] lg:min-h-[440px] lg:items-center">
      <Image
        src="/Contact/responsive.png"
        alt={t("imageAlt")}
        fill
        priority
        sizes="100vw"
        className="object-cover object-bottom lg:hidden"
      />
      <Image
        src="/Contact/hero.png"
        alt={t("imageAlt")}
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-center lg:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1392px] px-[18px] pt-12 pb-52 sm:px-[30px] sm:pt-14 sm:pb-64 lg:px-12 lg:py-20">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left"
        >
          <div className="inline-flex items-center justify-center gap-3 lg:justify-start">
            <span className="h-[2px] w-7 bg-[#F2B632]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase text-[#075664] sm:text-sm">
              {t("subtitle")}
            </span>
            <span className="h-[2px] w-7 bg-[#F2B632]" aria-hidden="true" />
          </div>

          <h1 className="font-heading mt-4 text-2xl font-bold leading-[1.12] tracking-tight text-[#075664] sm:text-4xl lg:text-[48px]sm:text-4xl lg:text-[48px]">
            {t("title")}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm font-medium leading-relaxed text-[#075664]/85 sm:text-base lg:mx-0 lg:text-[17px]">
            {t("description")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
