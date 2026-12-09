"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getHttpUrl,
  getSiteSetting,
} from "@/src/shared/config/site-settings";

const mapVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function ContactMap() {
  const t = useTranslations("ContactPage.map");
  const shouldReduceMotion = useReducedMotion();
  const settings = useSiteSettings();
  const address = getSiteSetting(settings, "site.contact.address.full");
  const mapsUrl = getHttpUrl(
    getSiteSetting(settings, "site.contact.mapsUrl"),
  );
  const brandName = getSiteSetting(settings, "site.brand.name");

  if (!address || !mapsUrl) {
    return null;
  }

  return (
    <motion.section
      variants={mapVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "show"}
      viewport={{ once: true, margin: "-60px" }}
      className="rounded-[24px] border border-[#e3eae6] bg-white p-6 shadow-[0_14px_36px_rgba(7,86,100,0.06)] sm:p-8"
    >
      <div className="flex items-start gap-3.5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[#8ED5D6]/35 text-[#075664]">
          <MapPin className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-heading text-xl font-extrabold tracking-tight text-[#075664] sm:text-2xl">
            {t("title")}
          </h2>
          <p className="mt-1 text-sm text-[#6b7c7d]">{t("description")}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
        <div className="relative h-[280px] overflow-hidden rounded-[18px] border border-[#e3eae6] sm:h-[320px]">
          <iframe
            id="contact-map"
            title={t("title")}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-white/80 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur-md transition hover:bg-white"
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#075664] text-white">
              <MapPin size={12} />
            </span>
            <span className="truncate text-xs font-bold text-[#075664]">
              {brandName ? `${brandName} · ` : ""}
              {address}
            </span>
          </a>
        </div>

        <div className="relative h-[240px] overflow-hidden rounded-[18px] border border-[#e3eae6] sm:h-[280px] lg:h-[320px]">
          <Image
            src="/Contact/photo.png"
            alt={t("photoAlt")}
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-cover"
          />
        </div>
      </div>
    </motion.section>
  );
}
