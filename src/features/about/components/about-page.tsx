"use client";

import Image from "next/image";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { MapPin, Star } from "lucide-react";

const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const collageImages = [
  {
    src: "/AboutUs/img-5593-1-1-c7ca4add 1.png",
    radius: "rounded-tl-[110px] rounded-tr-[110px] rounded-bl-[110px] rounded-br-[18px]",
  },
  {
    src: "/AboutUs/img-5593-1-1-c7ca4add 1 (1).png",
    radius: "rounded-tl-[110px] rounded-tr-[110px] rounded-br-[110px] rounded-bl-[18px]",
  },
  {
    src: "/AboutUs/img-5593-1-1-c7ca4add 1 (2).png",
    radius: "rounded-tl-[110px] rounded-bl-[110px] rounded-br-[110px] rounded-tr-[18px]",
  },
  {
    src: "/AboutUs/img-5593-1-1-c7ca4add 1 (3).png",
    radius: "rounded-tr-[110px] rounded-bl-[110px] rounded-br-[110px] rounded-tl-[18px]",
  },
];

export function AboutPage() {
  const t = useTranslations("AboutPage");
  const shouldReduceMotion = useReducedMotion();

  const tags = [
    t("company.tags.operations"),
    t("company.tags.planning"),
    t("company.tags.support"),
  ];

  const missionPoints = [
    t("mission.points.safety"),
    t("mission.points.schedules"),
    t("mission.points.pricing"),
  ];

  return (
    <div className="min-h-screen bg-[#F6F7F3] text-[#075664]">
      {/* ─── 1. Hero Section ─── */}
      <section className="relative flex min-h-[340px] w-full items-center overflow-hidden bg-[#F6F7F3] sm:min-h-[400px] lg:min-h-[440px]">
        <Image
          src="/AboutUs/hero.png"
          alt={t("hero.imageAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />

        {/* Soft left wash for dark teal heading readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F6F7F3] via-[#F6F7F3]/85 to-[#F6F7F3]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F6F7F3] to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1392px] px-[18px] py-16 sm:px-[30px] sm:py-20 lg:px-12">
          <motion.div
            variants={heroContainerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="show"
            className="max-w-2xl"
          >
            <motion.div
              variants={heroItemVariants}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[2px] w-7 bg-[#F2B632]" aria-hidden="true" />
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#075664] sm:text-sm">
                {t("hero.subtitle")}
              </span>
              <span className="h-[2px] w-7 bg-[#F2B632]" aria-hidden="true" />
            </motion.div>

            <motion.h1
              variants={heroItemVariants}
              className="font-heading mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#075664] sm:text-4xl lg:text-[48px]"
            >
              {t("hero.title")}
            </motion.h1>

            <motion.p
              variants={heroItemVariants}
              className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-[#075664]/85 sm:text-base lg:text-[17px]"
            >
              {t("hero.description")}
            </motion.p>
          </motion.div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1392px] px-[18px] py-10 sm:px-[30px] sm:py-14 lg:px-12 lg:py-16">
        {/* ─── 2. Who We Are Card ─── */}
        <motion.section
          variants={sectionVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-60px" }}
          className="rounded-[28px] border border-[#e6edea] bg-white p-6 shadow-[0_14px_40px_rgba(7,86,100,0.06)] sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-12">
            {/* Left Copy & Features */}
            <div>
              <span className="text-sm font-semibold italic text-[#d99d22]">
                {t("intro.eyebrow")}
              </span>
              <h2 className="font-heading mt-1 text-2xl font-extrabold tracking-tight text-[#075664] sm:text-3xl lg:text-[36px]">
                {t("company.title")}
              </h2>

              <div className="mt-4 space-y-4 text-sm leading-[1.7] text-[#5c7072] sm:text-[15px]">
                <p>{t("company.description.part1")}</p>
                <p>{t("company.description.part2")}</p>
              </div>

              {/* Pill Tags */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#8ED5D6] bg-[#F6F7F3] px-3.5 py-1.5 text-xs font-semibold text-[#075664]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stacked Feature Rows */}
              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3.5">
                  <Image
                    src="/AboutUs/feat-badge (1).svg"
                    alt=""
                    width={44}
                    height={44}
                    className="size-11 shrink-0"
                  />
                  <div>
                    <h3 className="text-sm font-extrabold text-[#075664]">
                      {t("company.features.exclusiveTrips.title")}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#6b7c7d] sm:text-[13px]">
                      {t("company.features.exclusiveTrips.description")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Image
                    src="/AboutUs/feat-badge.svg"
                    alt=""
                    width={44}
                    height={44}
                    className="size-11 shrink-0"
                  />
                  <div>
                    <h3 className="text-sm font-extrabold text-[#075664]">
                      {t("company.features.professionalGuides.title")}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#6b7c7d] sm:text-[13px]">
                      {t("company.features.professionalGuides.description")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 2x2 Leaf Collage */}
            <div className="mx-auto grid w-full max-w-[460px] grid-cols-2 gap-3.5 sm:gap-4 lg:ml-auto">
              {collageImages.map((img, index) => (
                <div
                  key={img.src}
                  className={`relative aspect-square overflow-hidden bg-[#dceceb] shadow-sm ${img.radius}`}
                >
                  <Image
                    src={img.src}
                    alt={`${t("company.imageAlt")} ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 45vw, 220px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* ─── 3. Our Mission ─── */}
        <motion.section
          variants={sectionVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 grid grid-cols-1 items-center gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-10"
        >
          <div className="relative aspect-[1.15/1] w-full overflow-hidden rounded-tl-[220px] rounded-tr-[220px] rounded-bl-[220px] rounded-br-[24px] bg-[#dceceb] shadow-[0_14px_36px_rgba(7,86,100,0.08)]">
            <Image
              src="/AboutUs/img-mission.png"
              alt={t("mission.imageAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover"
            />
          </div>

          <div className="rounded-[24px] bg-[#075664] p-7 text-white shadow-[0_14px_36px_rgba(7,86,100,0.16)] sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
                {t("mission.title")}
              </h2>
              <Image
                src="/AboutUs/dark-icon (1).svg"
                alt=""
                width={40}
                height={40}
                className="size-10 shrink-0"
              />
            </div>

            <p className="mt-4 text-base font-bold leading-snug text-white sm:text-lg">
              {t("mission.description")}
            </p>

            <ul className="mt-5 space-y-3 text-sm text-[#dceceb]">
              {missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-2 shrink-0 rounded-full bg-[#F2B632]"
                  />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-white/15 pt-4">
              <span className="text-xs font-extrabold tracking-wide text-[#F2B632]">
                {t("mission.footer")}
              </span>
            </div>
          </div>
        </motion.section>

        {/* ─── 4. Our Vision ─── */}
        <motion.section
          variants={sectionVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 grid grid-cols-1 items-center gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-10"
        >
          <div className="order-2 rounded-[24px] border border-[#e6edea] bg-white p-7 shadow-[0_14px_36px_rgba(7,86,100,0.06)] sm:p-10 lg:order-1">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#075664] sm:text-3xl">
                {t("vision.title")}
              </h2>
              <Image
                src="/AboutUs/dark-icon.svg"
                alt=""
                width={40}
                height={40}
                className="size-10 shrink-0"
              />
            </div>

            <p className="mt-4 text-base font-bold leading-snug text-[#075664] sm:text-lg">
              {t("vision.lead")}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#6b7c7d]">
              {t("vision.description")}
            </p>

            <div className="mt-6 border-t border-[#e6edea] pt-4">
              <span className="text-xs font-extrabold tracking-wide text-[#087D89]">
                {t("vision.footer")}
              </span>
            </div>
          </div>

          <div className="relative order-1 aspect-[1.15/1] w-full overflow-hidden rounded-tl-[220px] rounded-tr-[220px] rounded-br-[220px] rounded-bl-[24px] bg-[#dceceb] shadow-[0_14px_36px_rgba(7,86,100,0.08)] lg:order-2">
            <Image
              src="/AboutUs/photo-1582967788606-a171c1080cb0 1.png"
              alt={t("vision.imageAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover"
            />
          </div>
        </motion.section>

        {/* ─── 5. What We Offer ─── */}
        <motion.section
          variants={sectionVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 rounded-[28px] border border-[#e6edea] bg-white p-6 shadow-[0_14px_40px_rgba(7,86,100,0.06)] sm:p-10 lg:mt-14"
        >
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#075664] sm:text-[30px]">
            {t("offers.title")}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6b7c7d]">
            {t("offers.subtitle")}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-[18px] border border-[#dce8e6] bg-[#F6F7F3]/75 p-6 transition hover:border-[#8ED5D6] hover:bg-[#F6F7F3]">
              <Image
                src="/AboutUs/offer-badge.svg"
                alt=""
                width={40}
                height={40}
                className="size-10"
              />
              <h3 className="mt-4 text-base font-extrabold text-[#075664]">
                {t("offers.items.experiences.title")}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6b7c7d] sm:text-[13px]">
                {t("offers.items.experiences.description")}
              </p>
            </div>

            <div className="rounded-[18px] border border-[#dce8e6] bg-[#F6F7F3]/75 p-6 transition hover:border-[#8ED5D6] hover:bg-[#F6F7F3]">
              <span className="flex size-10 items-center justify-center rounded-[12px] bg-[#075664] text-white">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-extrabold text-[#075664]">
                {t("offers.items.destinations.title")}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6b7c7d] sm:text-[13px]">
                {t("offers.items.destinations.description")}
              </p>
            </div>

            <div className="rounded-[18px] border border-[#dce8e6] bg-[#F6F7F3]/75 p-6 transition hover:border-[#8ED5D6] hover:bg-[#F6F7F3]">
              <span className="flex size-10 items-center justify-center rounded-[12px] bg-[#075664] text-white">
                <Star className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-extrabold text-[#075664]">
                {t("offers.items.packages.title")}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6b7c7d] sm:text-[13px]">
                {t("offers.items.packages.description")}
              </p>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
