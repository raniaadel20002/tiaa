"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import type { ComponentType, SVGProps } from "react";

import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getHttpUrl,
  getMailtoHref,
  getSiteSetting,
  getTelHref,
  getWhatsAppUrl,
} from "@/src/shared/config/site-settings";

type ContactEntry = {
  id: string;
  value: string;
  href: string;
};

type ContactGroup = {
  id: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  entries: ContactEntry[];
};

const infoContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const infoCardVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function ContactInfo() {
  const t = useTranslations("ContactPage.info");
  const shouldReduceMotion = useReducedMotion();
  const settings = useSiteSettings();
  const groups: ContactGroup[] = [];

  const phoneEntries: ContactEntry[] = [];

  const primaryPhone = getSiteSetting(
    settings,
    "site.contact.phones.primary",
  );
  const primaryPhoneDisplay = getSiteSetting(
    settings,
    "site.contact.phones.primaryDisplay",
  );
  const primaryPhoneHref = getTelHref(primaryPhone);
  if (primaryPhoneHref && primaryPhoneDisplay) {
    phoneEntries.push({
      id: "phone-primary",
      value: primaryPhoneDisplay,
      href: primaryPhoneHref,
    });
  }

  const secondaryPhone = getSiteSetting(
    settings,
    "site.contact.phones.secondary",
  );
  const secondaryPhoneDisplay = getSiteSetting(
    settings,
    "site.contact.phones.secondaryDisplay",
  );
  const secondaryPhoneHref = getTelHref(secondaryPhone);
  if (secondaryPhoneHref && secondaryPhoneDisplay) {
    phoneEntries.push({
      id: "phone-secondary",
      value: secondaryPhoneDisplay,
      href: secondaryPhoneHref,
    });
  }

  const whatsappNumber = getSiteSetting(
    settings,
    "site.contact.whatsappNumber",
  );
  const whatsappHref = getWhatsAppUrl(whatsappNumber);
  if (
    whatsappHref &&
    whatsappNumber &&
    whatsappNumber !== primaryPhoneDisplay &&
    whatsappNumber !== secondaryPhoneDisplay
  ) {
    phoneEntries.push({
      id: "whatsapp",
      value: whatsappNumber,
      href: whatsappHref,
    });
  }

  if (phoneEntries.length > 0) {
    groups.push({
      id: "phones",
      icon: Phone,
      label: t("phone.label"),
      entries: phoneEntries,
    });
  }

  const emailEntries: ContactEntry[] = [];

  const primaryEmail = getSiteSetting(
    settings,
    "site.contact.emails.primary",
  );
  const primaryEmailHref = getMailtoHref(primaryEmail);
  if (primaryEmail && primaryEmailHref) {
    emailEntries.push({
      id: "email-primary",
      value: primaryEmail,
      href: primaryEmailHref,
    });
  }

  const secondaryEmail = getSiteSetting(
    settings,
    "site.contact.emails.secondary",
  );
  const secondaryEmailHref = getMailtoHref(secondaryEmail);
  if (secondaryEmail && secondaryEmailHref) {
    emailEntries.push({
      id: "email-secondary",
      value: secondaryEmail,
      href: secondaryEmailHref,
    });
  }

  if (emailEntries.length > 0) {
    groups.push({
      id: "emails",
      icon: Mail,
      label: t("email.label"),
      entries: emailEntries,
    });
  }

  const address = getSiteSetting(settings, "site.contact.address.full");
  const mapsUrl = getHttpUrl(
    getSiteSetting(settings, "site.contact.mapsUrl"),
  );
  if (address && mapsUrl) {
    groups.push({
      id: "location",
      icon: MapPin,
      label: t("location.label"),
      entries: [
        {
          id: "office-address",
          value: address,
          href: mapsUrl,
        },
      ],
    });
  }

  return (
    <div className="flex flex-col">
      <div className="mb-6">
        <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#087D89]">
          {t("eyebrow")}
        </span>
        <h2 className="font-heading mt-2 text-2xl font-extrabold tracking-tight text-[#075664] sm:text-3xl">
          {t("title")}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#6b7c7d] sm:text-[15px]">
          {t("description")}
        </p>
      </div>

      {groups.length > 0 ? (
        <motion.div
          variants={infoContainerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col gap-4"
        >
          {groups.map((group) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.id}
                variants={infoCardVariants}
                className="flex items-start gap-4 rounded-[18px] border border-[#e3eae6] bg-white p-5 shadow-[0_8px_24px_rgba(7,86,100,0.04)] transition-all duration-300 hover:border-[#b8d4d2] hover:shadow-[0_12px_28px_rgba(7,86,100,0.08)]"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#8ED5D6]/35 text-[#075664]">
                  <Icon className="size-5" />
                </span>

                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#087D89]">
                    {group.label}
                  </span>

                  <div className="mt-1.5 flex flex-col gap-1">
                    {group.entries.map((entry) => {
                      const opensNewTab = entry.href.startsWith("http");
                      return (
                        <a
                          key={entry.id}
                          href={entry.href}
                          target={opensNewTab ? "_blank" : undefined}
                          rel={opensNewTab ? "noopener noreferrer" : undefined}
                          className="break-words text-sm font-semibold leading-snug text-[#075664] transition-colors hover:text-[#087D89] sm:text-[15px]"
                        >
                          {entry.value}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      ) : null}
    </div>
  );
}
