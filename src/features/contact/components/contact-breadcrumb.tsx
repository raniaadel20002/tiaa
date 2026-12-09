"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/src/i18n/navigation";

export function ContactBreadcrumb() {
  const t = useTranslations("ContactPage.breadcrumb");
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.nav
      aria-label={t("ariaLabel")}
      className="mb-8 flex items-center justify-center gap-2 text-sm font-medium text-[#607476] sm:mb-12"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.5 }}
    >
      <Link
        href="/"
        className="transition-colors hover:text-[#075c61]"
      >
        {t("home")}
      </Link>
      <span aria-hidden="true" className="text-[#aabeba]">/</span>
      <span aria-current="page" className="font-semibold text-[#075c61]">{t("contact")}</span>
    </motion.nav>
  );
}
