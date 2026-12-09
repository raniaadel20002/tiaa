"use client";

import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { useQuestionsQuery } from "@/src/features/faq/api/get-questions";

function FaqSkeleton() {
  return (
    <div className="flex flex-col gap-3.5">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse rounded-[24px] border border-[#075664]/20 ${
            i === 0 ? "h-[120px] bg-[#8ED5D6]/50" : "h-[68px] bg-white"
          }`}
        />
      ))}
    </div>
  );
}

export function FaqSection() {
  const t = useTranslations("FAQ");
  const { data: questions, isLoading, isError } = useQuestionsQuery({
    pageSize: 6,
  });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#F6F7F3] py-[56px] sm:py-[72px] lg:py-[96px]"
    >
      <div className="mx-auto w-full max-w-[1392px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[370px_1fr] xl:grid-cols-[400px_1fr] lg:items-start lg:gap-x-14 lg:gap-y-8">
          {/* 1. Intro Block (Top on Mobile, Left-Top on Desktop) */}
          <div className="lg:col-start-1 lg:row-start-1">
            <div className="flex items-center gap-3 text-[13px] sm:text-[14px] font-medium tracking-[0.06em] text-[#075664]">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F2B632]"
              />
              <span>{t("eyebrow")}</span>
            </div>

            <h2 className="font-heading mt-3 text-[34px] sm:text-[40px] lg:text-[44px] font-bold leading-[1.15] tracking-[-0.02em] text-[#075664]">
              {t("title")}
            </h2>

            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.55] text-[#000000]">
              {t("subtitle")}
            </p>
          </div>

          {/* 2. Accordion List (Middle on Mobile, Right Column on Desktop) */}
          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
            {isLoading && !questions ? (
              <FaqSkeleton />
            ) : isError && !questions ? (
              <p className="text-sm text-[#607476]">{t("error")}</p>
            ) : questions && questions.length > 0 ? (
              <div className="flex flex-col gap-3.5">
                {questions.map((item, index) => {
                  const isOpen = openIndex === index;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-[24px] border px-6 transition-colors duration-200 ${
                        isOpen
                          ? "border-[#087D89] bg-[#8ED5D6] py-5"
                          : "border-[#075664]/60 bg-white py-4 hover:border-[#075664]"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-heading text-[17px] sm:text-[18px] font-bold leading-[1.35] text-[#075664]">
                          {item.text}
                        </span>

                        <span
                          aria-hidden="true"
                          className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors ${
                            isOpen
                              ? "bg-[#075664] text-white"
                              : "bg-[#F6F7F3] text-[#075664]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus size={18} strokeWidth={2.2} />
                          ) : (
                            <Plus size={18} strokeWidth={2.2} />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="mt-3 pr-10 text-[14px] sm:text-[15px] leading-[1.55] text-[#000000]">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-[#607476]">{t("empty")}</p>
            )}
          </div>

          {/* 3. Still Have a Question Card (Bottom on Mobile, Left-Bottom on Desktop) */}
          <div className="lg:col-start-1 lg:row-start-2 rounded-[24px] bg-[#075664] p-7 text-white">
            <h3 className="font-heading text-[20px] sm:text-[22px] font-bold leading-[1.25] text-white">
              {t("cardTitle")}
            </h3>

            <p className="mt-2 text-[14px] sm:text-[15px] leading-[1.5] text-white/90">
              {t("cardDescription")}
            </p>

            <Link
              href="/contact-us"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#F2B632] px-6 py-3 text-[14px] font-bold text-[#075664] transition-colors hover:bg-[#e5a825]"
            >
              <span>{t("cardCta")}</span>
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
