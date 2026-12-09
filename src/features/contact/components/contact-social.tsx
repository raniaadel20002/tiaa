"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion, type Variants, useReducedMotion } from "framer-motion";

import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import { getSiteSocialLinks } from "@/src/shared/config/site-settings";

const socialContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const socialItemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
};

export function ContactSocial() {
  const t = useTranslations("ContactPage.social");
  const shouldReduceMotion = useReducedMotion();

  const settings = useSiteSettings();
  const socialLinks = getSiteSocialLinks(settings);

  if (socialLinks.length === 0) {
    return null;
  }

  return (
    <div className="rounded-[22px] border border-[#e1e9e5] bg-white p-5 shadow-[0_8px_24px_rgba(18,55,57,0.05)] sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-heading text-lg font-extrabold tracking-[-0.03em] text-[#123739]">
            {t("title")}
          </h3>
        </div>

        <motion.div
          variants={socialContainerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-40px" }}
          className="flex items-center gap-2.5"
        >
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.name} variants={socialItemVariants}>
                <Link
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(`links.${item.name.toLowerCase()}`)}
                  className="flex size-11 items-center justify-center rounded-full bg-[#edf6f4] text-[#075c61] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#075c61] hover:text-white"
                >
                  <Icon className="size-4.5" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
