"use client";

import { TicketCheck, ZoomIn } from "lucide-react";
import { useTranslations } from "next-intl";

interface StepConfig {
  number: string;
  key: "step1" | "step2" | "step3" | "step4";
  align: "left" | "right";
}

const STEPS: StepConfig[] = [
  { number: "01", key: "step1", align: "left" },
  { number: "02", key: "step2", align: "right" },
  { number: "03", key: "step3", align: "left" },
  { number: "04", key: "step4", align: "right" },
];

function StepIcon({ stepKey }: { stepKey: StepConfig["key"] }) {
  switch (stepKey) {
    case "step1":
      return (
        <ZoomIn
          size={26}
          strokeWidth={2}
          className="text-[#075664]"
          aria-hidden="true"
        />
      );
    case "step2":
      return (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src="/Home/HowItWorks/Calendar%20icon.svg"
          alt=""
          aria-hidden="true"
          className="size-6 sm:size-7 object-contain"
        />
      );
    case "step3":
      return (
        <TicketCheck
          size={26}
          strokeWidth={2}
          className="text-[#075664]"
          aria-hidden="true"
        />
      );
    case "step4":
      return (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src="/Home/HowItWorks/Suitcase%20icon.svg"
          alt=""
          aria-hidden="true"
          className="size-6 sm:size-7 object-contain"
        />
      );
  }
}

export function HowItWorksSection() {
  const t = useTranslations("HowItWorks");

  return (
    <section
      id="how-it-works"
      className="bg-white py-[56px] sm:py-[72px] lg:py-[96px]"
    >
      <div className="relative mx-auto w-full max-w-[1392px] px-5 sm:px-8 lg:px-12">
        {/* Top-Right Decorative Airplane Sketch SVG (Desktop) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Home/HowItWorks/Frame.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-12 top-0 w-[135px] h-auto select-none"
        />

        {/* Centered Heading Block */}
        <div className="mx-auto max-w-[640px] text-center">
          <div className="flex items-center justify-center gap-3 text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.08em] text-[#075664]">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-10 rounded-full bg-[#F2B632]"
            />
            <span>{t("eyebrow")}</span>
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-10 rounded-full bg-[#F2B632]"
            />
          </div>

          <h2 className="font-heading mt-3 text-[32px] sm:text-[40px] lg:text-[46px] font-bold leading-[1.15] tracking-[-0.02em] text-[#075664]">
            {t("title")}
          </h2>

          <p className="mx-auto mt-3 max-w-[540px] text-[15px] sm:text-[17px] leading-[1.5] text-[#000000]">
            {t("subtitle")}
          </p>
        </div>

        {/* 2x2 Steps Grid */}
        <div className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-12">
          {STEPS.map((step) => {
            const isLeft = step.align === "left";

            return (
              <div
                key={step.number}
                className="relative min-h-[180px] sm:min-h-[205px] w-full"
              >
                {/* Open Route SVG Border */}
                <svg
                  viewBox="0 0 551 199"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 h-full w-full ${isLeft ? "" : "rotate-180"
                    }`}
                >
                  <path
                    d="M243.25 1.25H39.25C13.9167 1.25 1.25 13.9167 1.25 39.25V159.25C1.25 184.583 13.9167 197.25 39.25 197.25H489.25C522.25 197.25 549.25 170.25 549.25 137.25C549.25 104.25 522.25 77.25 489.25 77.25C456.25 77.25 429.25 104.25 429.25 137.25"
                    stroke="#087D89"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                {/* Dotted Connector Line */}
                <span
                  aria-hidden="true"
                  className={
                    isLeft
                      ? "pointer-events-none absolute top-[1px] left-[45%] right-[19%] h-[2.5px] bg-[radial-gradient(circle,#087D89_1px,transparent_1.5px)] bg-[length:8px_2.5px] bg-repeat-x"
                      : "pointer-events-none absolute bottom-[1px] left-[19%] right-[45%] h-[2.5px] bg-[radial-gradient(circle,#087D89_1px,transparent_1.5px)] bg-[length:8px_2.5px] bg-repeat-x"
                  }
                />

                {/* Outlined Step Number */}
                <span
                  aria-hidden="true"
                  style={{ WebkitTextStroke: "1px #075664" }}
                  className={`font-heading pointer-events-none absolute select-none bg-white px-2 text-[32px] sm:text-[36px] font-semibold leading-none text-transparent ${isLeft
                      ? "-top-4 right-[6%] sm:right-[7%]"
                      : "-bottom-4 left-[6%] sm:left-[7%]"
                    }`}
                >
                  {step.number}
                </span>

                {/* Circular Icon Centered Inside Open Loop */}
                <div
                  className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 flex size-[52px] sm:size-[62px] items-center justify-center rounded-full bg-[#8ED5D6] ${isLeft
                      ? "left-[88.8%] top-[69%]"
                      : "left-[11.2%] top-[31%]"
                    }`}
                >
                  <StepIcon stepKey={step.key} />
                </div>

                {/* Step Content */}
                <div
                  className={`relative z-10 flex h-full flex-col justify-center py-8 sm:py-10 ${isLeft
                      ? "pl-6 sm:pl-9 pr-[24%] sm:pr-[23%] text-left"
                      : "pr-6 sm:pr-9 pl-[24%] sm:pl-[23%] text-right"
                    }`}
                >
                  <h3 className="font-heading text-[20px] sm:text-[23px] font-bold leading-[1.25] text-[#075664]">
                    {t(`steps.${step.key}.title`)}
                  </h3>
                  <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.55] text-[#000000]">
                    {t(`steps.${step.key}.description`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom-Left Decorative Airplane Sketch SVG (Mobile) */}
        <div className="mt-8 flex justify-start lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Home/HowItWorks/Frame.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none w-[110px] h-auto select-none"
          />
        </div>
      </div>
    </section>
  );
}
