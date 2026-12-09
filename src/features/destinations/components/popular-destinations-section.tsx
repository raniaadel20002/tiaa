"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue } from "framer-motion";
import { useTranslations } from "next-intl";

import { usePopularDestinationsQuery } from "@/src/features/destinations/api/get-popular-destinations";
import { DestinationCard } from "@/src/features/destinations/components/destination-card";

export function PopularDestinationsSection() {
  const { data: destinations, isLoading, error } = usePopularDestinationsQuery();
  const t = useTranslations("PopularDestinations");
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const x = useMotionValue(0);

  const [isOverflowing, setIsOverflowing] = useState(false);
  const [maxDrag, setMaxDrag] = useState(0);

  const count = destinations?.length ?? 0;

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const checkOverflow = () => {
      const style = window.getComputedStyle(track);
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

  if (error || (!isLoading && count === 0)) {
    return null;
  }

  return (
    <section
      id="destinations"
      className="overflow-x-clip bg-[#F6F7F3] py-[56px] sm:py-[72px] lg:py-[96px]"
    >
      <div className=" w-full max-w-[1480px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
          {/* Left Copy Column */}
          <div className="px-5 sm:px-8 lg:px-0 lg:w-[360px] xl:w-[385px] shrink-0">
            {/* Eyebrow with Golden Line on Right */}
            <div className="flex items-center gap-3 text-[13px] sm:text-[14px] font-medium text-[#075664]">
              <span>{t("eyebrow")}</span>
              <span
                aria-hidden="true"
                className="h-[2px] w-10 rounded-full bg-[#F2B632]"
              />
            </div>

            {/* Heading */}
            <h2 className="font-heading mt-3 text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.15] tracking-[-0.02em] text-[#075664]">
              {t("title")}
            </h2>

            {/* Description */}
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.55] text-[#000000]">
              {t("subtitle")}
            </p>

            {/* Desktop Decorative Route Doodle */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Home/Destinations/doodle.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none mt-8 hidden lg:block w-[165px] h-auto select-none"
            />
          </div>

          {/* Right Framer Motion Drag Destination Cards */}
          <div
            ref={containerRef}
            className="w-full lg:w-auto lg:flex-1 min-w-0 overflow-hidden"
          >
            {isLoading ? (
              <div className="flex gap-5 lg:gap-6 overflow-hidden px-5 sm:px-8 lg:px-0 ">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-[270px] w-[190px] sm:h-[310px] sm:w-[220px] lg:h-[350px] lg:w-[250px] shrink-0 animate-pulse rounded-tl-[72px] sm:rounded-tl-[84px] lg:rounded-tl-[96px] rounded-br-[72px] sm:rounded-br-[84px] lg:rounded-br-[96px] bg-[#dfe9e6]"
                  />
                ))}
              </div>
            ) : (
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
                className={`flex gap-5 lg:gap-6 px-5 sm:px-8 lg:px-0 ${
                  isOverflowing
                    ? "w-max justify-start cursor-grab active:cursor-grabbing select-none touch-pan-y"
                    : "w-full justify-center"
                }`}
              >
                {destinations?.map((destination) => (
                  <div key={destination.id} className="shrink-0">
                    <DestinationCard destination={destination} variant="home" />
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </div>

        {/* Mobile Decorative Route Doodle Below Cards */}
        <div className="mt-6 flex justify-center lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Home/Destinations/doodle.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none w-[145px] h-auto select-none"
          />
        </div>
      </div>
    </section>
  );
}
