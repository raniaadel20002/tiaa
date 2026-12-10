"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue } from "framer-motion";
import { useTranslations } from "next-intl";

import { useTripTypesQuery } from "@/src/features/categories/api/get-trip-types";
import { CategoryCard } from "@/src/features/categories/components/category-card";

export function CategoriesSection() {
  const { data: tripTypes, isLoading, error } = useTripTypesQuery();
  const t = useTranslations("Categories");
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const x = useMotionValue(0);

  const [isOverflowing, setIsOverflowing] = useState(false);
  const [maxDrag, setMaxDrag] = useState(0);

  const categories = tripTypes ?? [];
  const count = categories.length;

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const checkOverflow = () => {
      const style = window.getComputedStyle(track);
      if (style.display === "grid") {
        setIsOverflowing(false);
        setMaxDrag(0);
        x.set(0);
        return;
      }

      const paddingX =
        parseFloat(style.paddingLeft || "0") +
        parseFloat(style.paddingRight || "0");
      const gap = parseFloat(style.columnGap || style.gap || "0");
      const children = Array.from(track.children) as HTMLElement[];
      const contentWidth =
        children.reduce(
          (sum, child) => sum + child.getBoundingClientRect().width,
          0,
        ) +
        Math.max(0, children.length - 1) * gap +
        paddingX;

      const availableWidth = container.clientWidth;
      const overflow = Math.max(0, contentWidth - availableWidth);

      if (overflow > 1) {
        setIsOverflowing(true);
        setMaxDrag(overflow);
        if (x.get() < -overflow) {
          x.set(-overflow);
        }
      } else {
        setIsOverflowing(false);
        setMaxDrag(0);
        x.set(0);
      }
    };

    checkOverflow();
    const rafId = window.requestAnimationFrame(checkOverflow);
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(container);
    observer.observe(track);
    Array.from(track.children).forEach((child) => observer.observe(child));
    window.addEventListener("resize", checkOverflow);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", checkOverflow);
    };
  }, [count, x]);

  const handleClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  if (isLoading) {
    return (
      <section
        id="experiences"
        className="bg-[#F6F7F3] py-[56px] sm:py-[72px] lg:py-[96px]"
      >
        <div className="mx-auto w-full max-w-[1392px]">
          <div className="mx-auto flex max-w-[580px] flex-col items-center px-5 sm:px-8 lg:px-12 text-center">
            <div className="h-3.5 w-36 animate-pulse rounded bg-[#dfe9e6]" />
            <div className="mt-4 h-10 w-80 max-w-full animate-pulse rounded-xl bg-[#dfe9e6]" />
            <div className="mt-3 h-5 w-96 max-w-full animate-pulse rounded bg-[#dfe9e6]" />
          </div>

          <div className="mt-10 sm:mt-12 lg:mt-14 flex gap-5 overflow-hidden px-5 sm:px-8 lg:grid lg:grid-cols-5 lg:gap-7 xl:gap-8 lg:px-12">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-[196px] sm:w-[224px] shrink-0 lg:w-auto"
              >
                <div className="aspect-square w-full animate-pulse rounded-[25.33px] bg-[#dfe9e6]" />
                <div className="mx-auto mt-4 h-5 w-28 animate-pulse rounded bg-[#dfe9e6]" />
                <div className="mx-auto mt-2 h-4 w-20 animate-pulse rounded bg-[#dfe9e6]" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const hasNoData = Boolean(error) || count === 0;

  return (
    <section
      id="experiences"
      className="bg-[#F6F7F3] py-[56px] sm:py-[72px] lg:py-[96px]"
    >
      <div className="relative mx-auto w-full max-w-[1392px]">
        {/* Decorative Palm Tree Sketch SVG */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Home/Categories/Frame.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-2 sm:left-8 lg:left-12 -top-9 sm:top-0 w-[86px] sm:w-[116px] lg:w-[140px] h-auto select-none"
        />

        {/* Centered Heading Block */}
        <div className="relative z-10 mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <div className="flex items-center justify-center gap-3 text-[14px] sm:text-[15px] font-sans font-bold uppercase tracking-[0.08em] text-[#075664]">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-10 rounded-full bg-[#F2B632]"
            />
            <span>{t("subtitle")}</span>
            <span
              aria-hidden="true"
              className="h-[2px] w-8 sm:w-10 rounded-full bg-[#F2B632]"
            />
          </div>

          <h2 className="font-heading mt-3 text-[30px] sm:text-[44px] lg:text-[46px] font-bold leading-[1.15] tracking-[-0.02em] text-[#075664]">
            {t("title")}
          </h2>

          <p className="font-sans mx-auto mt-3 text-[14px] sm:text-[17px] leading-[1.55] text-[#000000]">
            {t("description")}
          </p>
        </div>

        {/* Empty State or 5-Column Desktop Grid / Framer Motion Drag Carousel */}
        {hasNoData ? (
          <div className="mx-auto mt-10 sm:mt-12 max-w-[540px] px-5 sm:px-8 lg:px-12">
            <div className="rounded-[20px] border border-[#dfe9e6] bg-white px-6 py-10 text-center">
              <p className="text-sm sm:text-base font-medium text-[#607476]">
                {t("empty")}
              </p>
            </div>
          </div>
        ) : (
          <div
            ref={containerRef}
            className="mt-10 sm:mt-12 lg:mt-14 w-full min-w-0 overflow-hidden lg:px-12"
          >
            <motion.div
              ref={trackRef}
              style={{ x: isOverflowing ? x : 0 }}
              drag={isOverflowing ? "x" : false}
              dragConstraints={{ left: -maxDrag, right: 0 }}
              dragElastic={0.08}
              dragTransition={{
                bounceStiffness: 350,
                bounceDamping: 32,
                power: 0.28,
                timeConstant: 240,
              }}
              onDragStart={() => {
                isDraggingRef.current = true;
              }}
              onDragEnd={() => {
                window.setTimeout(() => {
                  isDraggingRef.current = false;
                }, 50);
              }}
              onClickCapture={handleClickCapture}
              className={`flex gap-5 px-5 sm:px-8 lg:px-0 ${
                isOverflowing
                  ? "w-max justify-start cursor-grab active:cursor-grabbing select-none touch-pan-y"
                  : "w-full justify-center"
              } ${
                count === 5
                  ? "lg:grid lg:w-full lg:grid-cols-5 lg:gap-7 xl:gap-8 lg:cursor-auto"
                  : "lg:gap-7 xl:gap-8"
              }`}
            >
              {categories.map((tripType) => (
                <div
                  key={tripType.id}
                  className={`w-[196px] sm:w-[224px] shrink-0 ${
                    count === 5 ? "lg:w-auto" : "lg:w-[224px] xl:w-[236px]"
                  }`}
                >
                  <CategoryCard
                    tripType={tripType}
                    subtitle={t("exploreTrips")}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
