
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function TransferHero() {
  const t = useTranslations("TransferPage.hero");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[437px] w-full items-start overflow-hidden bg-[#F6F7F3] sm:min-h-[390px] sm:items-center lg:min-h-[430px]">

      {/* Mobile Background */}
      <Image
        src="/Transfer/responsive.png"
        alt={t("imageAlt")}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center sm:hidden"
      />

      {/* Desktop Background */}
      <Image
        src="/Transfer/hero.png"
        alt={t("imageAlt")}
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-center sm:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1392px] px-5 pt-[20px] pb-16 text-center sm:px-8 sm:py-20 sm:text-left lg:px-12">

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto max-w-2xl sm:mx-0"
        >
          <div className="inline-flex items-center justify-center gap-2 sm:gap-3">
            <span className="h-[2px] w-5 bg-[#F2B632] sm:w-7" aria-hidden="true" />

            <span className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#075664] sm:text-xs sm:tracking-[0.18em]">
              {t("eyebrow")}
            </span>

            <span className="h-[2px] w-5 bg-[#F2B632] sm:w-7" aria-hidden="true" />
          </div>

          <h1 className="font-heading mt-3 text-[20px] font-bold leading-[1.25] tracking-tight text-[#075664] sm:mt-4 sm:text-4xl lg:text-[48px]">
            {t("title")}
          </h1>

          <p className="mx-auto mt-3 max-w-[290px] text-[11px] font-semibold leading-[1.65] text-[#075664] sm:mx-0 sm:mt-4 sm:max-w-xl sm:text-base sm:leading-relaxed">
            {t("description")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
