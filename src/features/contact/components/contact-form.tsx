"use client";

import { type FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getSiteSetting,
  getWhatsAppUrl,
} from "@/src/shared/config/site-settings";

const formVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function ContactForm() {
  const t = useTranslations("ContactPage.form");
  const shouldReduceMotion = useReducedMotion();
  const settings = useSiteSettings();
  const brandName = getSiteSetting(settings, "site.brand.name");
  const whatsappNumber = getSiteSetting(
    settings,
    "site.contact.whatsappNumber",
  );
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const whatsappMessage = t("whatsappMessage", {
      brand: brandName || "Zabargad",
      name: formData.name,
      whatsapp: formData.whatsapp,
      message: formData.message,
    });
    const whatsappUrl = getWhatsAppUrl(whatsappNumber, whatsappMessage);

    if (!whatsappUrl) {
      return;
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      variants={formVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "show"}
      viewport={{ once: true, margin: "-60px" }}
      className="rounded-[24px] border border-[#e3eae6] bg-white p-6 shadow-[0_14px_36px_rgba(7,86,100,0.06)] sm:p-8 lg:p-10"
    >
      <div className="mb-6">
        <h2 className="font-heading text-xl font-extrabold tracking-tight text-[#075664] sm:text-2xl">
          {t("title")}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#6b7c7d]">
          {t("description")}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-xs font-bold text-[#075664]"
            >
              {t("fields.name.label")}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder={t("fields.name.placeholder")}
              className="h-12 w-full rounded-[14px] border border-[#dce6e4] bg-[#F6F7F3] px-4 text-sm font-medium text-[#075664] outline-none transition placeholder:text-[#8fa09f] focus:border-[#087D89] focus:bg-white focus:ring-2 focus:ring-[#8ED5D6]/50"
              required
            />
          </div>

          <div>
            <label
              htmlFor="contact-whatsapp"
              className="mb-2 block text-xs font-bold text-[#075664]"
            >
              {t("fields.whatsapp.label")}
            </label>
            <input
              id="contact-whatsapp"
              name="whatsapp"
              type="tel"
              value={formData.whatsapp}
              onChange={(e) =>
                setFormData({ ...formData, whatsapp: e.target.value })
              }
              placeholder={t("fields.whatsapp.placeholder")}
              className="h-12 w-full rounded-[14px] border border-[#dce6e4] bg-[#F6F7F3] px-4 text-sm font-medium text-[#075664] outline-none transition placeholder:text-[#8fa09f] focus:border-[#087D89] focus:bg-white focus:ring-2 focus:ring-[#8ED5D6]/50"
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-xs font-bold text-[#075664]"
          >
            {t("fields.message.label")}
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            placeholder={t("fields.message.placeholder")}
            rows={5}
            className="w-full resize-none rounded-[14px] border border-[#dce6e4] bg-[#F6F7F3] px-4 py-3.5 text-sm font-medium text-[#075664] outline-none transition placeholder:text-[#8fa09f] focus:border-[#087D89] focus:bg-white focus:ring-2 focus:ring-[#8ED5D6]/50"
            required
          />
        </div>

        <button
          type="submit"
          className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#F2B632] px-7 text-sm font-extrabold text-[#075664] shadow-[0_8px_20px_rgba(242,182,50,0.28)] transition hover:bg-[#e5a922] active:scale-[0.99]"
        >
          <Send className="size-4" aria-hidden="true" />
          <span>{t("submit")}</span>
        </button>

        <p className="pt-1 text-center text-xs text-[#888888]">
          {t("privacyNote")}
        </p>
      </form>
    </motion.div>
  );
}
