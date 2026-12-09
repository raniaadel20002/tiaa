"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronRight, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { useQuestionsQuery, type Question } from "@/src/features/faq/api/get-questions";
import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getSiteSetting,
  getWhatsAppUrl,
} from "@/src/shared/config/site-settings";

function FaqSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-[60px] animate-pulse rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd]"
        />
      ))}
    </div>
  );
}

export function FaqPage() {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set([1]));
  const [searchQuery, setSearchQuery] = useState("");
  const t = useTranslations("FaqPage");
  const faqT = useTranslations("FAQ");
  const settings = useSiteSettings();
  const whatsappHref = getWhatsAppUrl(
    getSiteSetting(settings, "site.contact.whatsappNumber"),
    "Hello! I have a question about your tours and activities.",
  );
  const { data: questions, isLoading } = useQuestionsQuery();

  const defaultQuestions: Question[] = [
    { id: 1, text: faqT("defaults.q1"), answer: faqT("defaults.a1") },
    { id: 2, text: faqT("defaults.q2"), answer: faqT("defaults.a2") },
    { id: 3, text: faqT("defaults.q3"), answer: faqT("defaults.a3") },
    { id: 4, text: faqT("defaults.q4"), answer: faqT("defaults.a4") },
    { id: 5, text: faqT("defaults.q5"), answer: faqT("defaults.a5") },
    { id: 6, text: faqT("defaults.q6"), answer: faqT("defaults.a6") },
  ];

  const activeQuestions: Question[] =
    questions && questions.length > 0 ? questions : defaultQuestions;

  const filteredQuestions = activeQuestions.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      item.text.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q)
    );
  });

  function toggleItem(id: number) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-[#fdfcf9] text-[var(--color-deep-ocean)]">
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#edf6f3] via-[#f7faf6] to-[#fdfcf9] pb-10 pt-8 sm:pb-14 sm:pt-10">
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="relative z-10 mb-8 flex items-center gap-1.5 text-xs font-medium text-[var(--color-muted)] sm:text-sm"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[var(--color-ocean)]"
            >
              {t("breadcrumb.home")}
            </Link>
            <ChevronRight size={14} className="text-[#b4d3ce]" />
            <span className="font-semibold text-[var(--color-deep-ocean)]">
              {t("breadcrumb.faq")}
            </span>
          </nav>

          <div className="relative z-10 mx-auto max-w-[780px] text-center">
            <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--color-ocean)] sm:text-[13px]">
              <span className="h-0.5 w-5 rounded-full bg-[#efa153]" />
              {t("hero.eyebrow")}
              <span className="h-0.5 w-5 rounded-full bg-[#efa153]" />
            </p>

            <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-[-0.045em] text-[var(--color-deep-ocean)] sm:text-4xl lg:text-[48px]">
              {t("hero.title")}
            </h1>

            <p className="mx-auto mt-4 max-w-[620px] text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {t("hero.subtitle")}
            </p>

            <div className="relative mx-auto mt-8 max-w-[560px] sm:mt-10">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#8ba9a5]">
                <Search size={18} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("search.placeholder")}
                className="w-full rounded-2xl border border-[#dfe9e6] bg-white/95 py-3.5 pl-11 pr-11 text-sm text-[var(--color-deep-ocean)] shadow-[0_8px_30px_rgba(6,62,66,0.07)] outline-none transition-all placeholder:text-[#8ba9a5] focus:border-[var(--color-ocean)] focus:ring-4 focus:ring-[#075c61]/10"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={t("search.clearSearch")}
                  className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3.5 text-[#8ba9a5] transition-colors hover:text-[var(--color-deep-ocean)]"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <main className="pb-16 sm:pb-20 lg:pb-24">
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-[1200px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 120 65"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              className="pointer-events-none absolute left-[-2%] top-[38%] hidden w-[180px] -rotate-6 text-[#075c61] opacity-65 xl:block"
            >
              <path d="M6 18c12-14 23 14 36 0s24 14 36 0 24 14 36 0M15 36c12-14 23 14 36 0s24 14 36 0M30 54c12-14 23 14 36 0s24 14 36 0" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              className="pointer-events-none absolute right-[-2%] top-[6%] hidden size-[180px] rotate-12 text-[#d78f45] opacity-75 xl:block"
            >
              <path d="M33 55c-5-13 5-27 18-27 15-1 25 12 20 27-4 12-21 17-31 10-4-3-7-6-7-10zM50 13l1-8m22 15 7-8m7 28 9-3m-10 26 8 5M64 82l3 10M39 82l-3 11M17 67l-8 5M16 43l-10-3m18-19-7-8" />
            </svg>
            <section className="relative z-10 mx-auto max-w-[820px]">
              <div className="mb-6 flex flex-col items-center gap-2 text-center">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-ocean)]">
                  Helpful answers
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--color-deep-ocean)] sm:text-[28px]">
                    Common questions
                  </h2>
                  <span className="rounded-full border border-[#dfe9e6] bg-white px-3 py-1.5 text-xs font-bold text-[var(--color-muted)]">
                    {filteredQuestions.length}{" "}
                    {filteredQuestions.length === 1 ? "answer" : "answers"}
                  </span>
                </div>
              </div>
              {isLoading && !questions ? (
                <FaqSkeleton />
              ) : filteredQuestions.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#b4d3ce] bg-[#f7fbfd] p-8 text-center sm:p-12">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[var(--color-muted)] shadow-xs">
                    <Search size={22} />
                  </div>
                  <h3 className="text-base font-bold text-[var(--color-deep-ocean)]">
                    {t("search.noResults")} &ldquo;{searchQuery}&rdquo;
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--color-ocean)] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--color-ocean-hover)]"
                  >
                    {t("search.clearSearch")}
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {filteredQuestions.map((item) => {
                    const isOpen = openItems.has(item.id);

                    return (
                      <article
                        key={item.id}
                        className={`group overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                          isOpen
                            ? "border-[#b4d3ce] shadow-[0_8px_28px_rgba(6,62,66,0.08)]"
                            : "border-[#dfe9e6] shadow-[0_2px_8px_rgba(6,62,66,0.03)] hover:border-[#b4d3ce]"
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${item.id}`}
                          onClick={() => toggleItem(item.id)}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6"
                        >
                          <span
                            className={`text-left text-[15px] font-bold transition-colors sm:text-base ${
                              isOpen
                              ? "text-[var(--color-ocean)]"
                              : "text-[var(--color-deep-ocean)] group-hover:text-[var(--color-ocean)]"
                            }`}
                          >
                            {item.text}
                          </span>
                          <ChevronDown
                            size={20}
                            strokeWidth={2.4}
                            className={`shrink-0 transition-transform duration-300 ${
                              isOpen
                                ? "rotate-180 text-[var(--color-ocean)]"
                                : "text-[#8ba9a5] group-hover:text-[var(--color-deep-ocean)]"
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.div
                              id={`faq-answer-${item.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeOut" }}
                            >
                              <div className="border-t border-[#dfe9e6] bg-[#fdfcf9] px-5 pb-5 pt-4 sm:px-6">
                                <p className="text-sm font-normal leading-7 text-[var(--color-muted)] sm:text-[14.5px]">
                                  {item.answer}
                                </p>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {whatsappHref ? (
          <div className="relative mt-16 overflow-hidden rounded-3xl border border-[#dfe9e6] bg-gradient-to-br from-[#edf6f3] via-white to-[#f7f4ee] p-6 shadow-[0_12px_35px_rgba(6,62,66,0.06)] sm:mt-20 sm:p-10 lg:p-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 340 190"
              fill="none"
              className="pointer-events-none absolute -right-8 -top-8 hidden w-[300px] text-[#075c61]/10 sm:block"
            >
              <path
                d="M5 150c54-20 61-94 113-90 52 4 33 83 86 83 42 0 70-41 130-88"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="4 9"
                strokeLinecap="round"
              />
              <circle cx="5" cy="150" r="6" fill="#efa153" />
              <circle cx="334" cy="55" r="6" fill="#075c61" />
            </svg>
            <div className="relative flex flex-col items-center justify-between gap-6 sm:gap-8 lg:flex-row">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:gap-5 sm:text-left">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-md shadow-emerald-500/25">
                  <WhatsAppIcon className="size-7" />
                </div>
                <div>
                  <p className="mb-1 text-xs font-black uppercase tracking-wider text-[var(--color-ocean)]">
                    {t("support.eyebrow")}
                  </p>
                  <h3 className="font-heading text-xl font-extrabold tracking-tight text-[var(--color-deep-ocean)] sm:text-2xl">
                    {t("support.title")}
                  </h3>
                  <p className="mt-2 max-w-[620px] text-xs leading-relaxed text-[var(--color-muted)] sm:text-sm">
                    {t("support.subtitle")}
                  </p>
                </div>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition-all hover:bg-[#1ebe5d] hover:shadow-lg hover:scale-105 active:scale-95"
              >
                <WhatsAppIcon className="size-5" />
                <span>{t("support.button")}</span>
              </a>
            </div>
          </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
