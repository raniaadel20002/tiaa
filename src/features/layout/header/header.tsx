"use client";

import Image from "next/image";
import { ChevronDown, MapPin, ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useRef, useEffect, useSyncExternalStore } from "react";
import {
  motion,
  AnimatePresence,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";

import { LanguageSwitcher } from "./language-switcher";
import { navItems } from "@/src/features/layout/constants/navigation";
import { useCartStore } from "@/src/store/use-cart-store";
import { useDestinationsQuery } from "@/src/features/categories/api/get-destinations";
import { useSiteSetting } from "@/src/shared/components/site-settings-provider";
import { Link, usePathname } from "@/src/i18n/navigation";

const emptySubscribe = () => () => {};
// Resilient default destinations in case API is offline or loading
const DEFAULT_DESTINATIONS = [
  { id: 2, name: "Hurghada" },
  { id: 5, name: "Cairo" },
  { id: 6, name: "Luxor" },
  { id: 4, name: "Aswan" },
  { id: 3, name: "Giza" },
];

const headerEntranceVariants = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function Header() {
  const [activeDropdown, setActiveDropdown] = useState<"destinations" | null>(null);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const headerT = useTranslations("Header");
  const navT = useTranslations("Navigation");
  const brandName = useSiteSetting("site.brand.name");
  const cartItemsCount = useCartStore((state) => state.items.length);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const entranceControls = useAnimationControls();

  useEffect(() => {
    if (shouldReduceMotion) {
      entranceControls.set("visible");
      return;
    }

    entranceControls.set("hidden");
    void entranceControls.start("visible");
  }, [entranceControls, shouldReduceMotion]);

  // Track window scroll to elevate header with solid background & shadow
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 16);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch destinations for dropdown
  const { data: destinations } = useDestinationsQuery(false);
  const displayDestinations =
    destinations && destinations.length > 0 ? destinations : DEFAULT_DESTINATIONS;

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setActiveDropdown(null);
      }
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(target)) {
        setMobileDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function isActiveHref(href: string) {
    if (href === "/") return pathname === "/";
    return href.startsWith("/") && pathname.startsWith(href);
  }

  const headerPositionClass = isHomePage ? "fixed top-0 left-0 right-0" : "sticky top-0";
  const headerSurfaceClass =
    isHomePage && !isScrolled
      ? "bg-transparent"
      : "bg-white/95 backdrop-blur-md border-b border-[#edf1ef] shadow-[0_4px_20px_rgba(6,62,66,0.06)]";

  return (
    <motion.header
      initial={false}
      animate={entranceControls}
      variants={headerEntranceVariants}
      className={`${headerPositionClass} z-50 w-full transition-colors duration-200 ${headerSurfaceClass}`}
    >
      {/* Top Row: Logo, Desktop Nav, Language + Cart */}
      <div className="mx-auto flex h-[68px] sm:h-[76px] lg:h-[88px] w-full max-w-[1392px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center transition-transform hover:scale-[1.01] active:scale-98"
          aria-label={brandName ?? headerT("logoHome")}
        >
          <Image
            src="/Home/hero/logo.png"
            alt={brandName ?? "Tiaa Egypt"}
            width={140}
            height={56}
            priority
            unoptimized
            className="h-[44px] sm:h-[50px] lg:h-[54px] w-auto object-contain"
          />
        </Link>

        {/* Desktop Primary Navigation */}
        <nav
          className="hidden items-center gap-7 xl:gap-9 lg:flex"
          aria-label={headerT("primaryNavigation")}
          ref={dropdownRef}
        >
          {navItems.map((item) => {
            const isActive = isActiveHref(item.href);
            const isMenuOpen = activeDropdown === item.menuType;

            if (item.hasMenu) {
              return (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDropdown((prev) =>
                        prev === item.menuType ? null : (item.menuType ?? null),
                      )
                    }
                    className={`group relative flex items-center gap-1 py-2 text-[15px] transition-colors cursor-pointer ${
                      isActive || isMenuOpen
                        ? "font-bold text-[#F2B632]"
                        : "font-medium text-[#075664] hover:text-[#087D89]"
                    }`}
                  >
                    <span>{navT(item.labelKey)}</span>
                    <ChevronDown
                      size={14}
                      strokeWidth={2.2}
                      className={`transition-transform duration-200 ${
                        isMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[4px] rounded-full bg-[#F2B632]"
                      />
                    )}
                  </button>

                  {/* Destinations Dropdown Card */}
                  <AnimatePresence>
                    {isMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="absolute left-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-[#dfe9e6] bg-white p-2 shadow-[0_12px_36px_rgba(6,62,66,0.12)] z-50"
                      >
                        <Link
                          href="/experiences"
                          className="flex items-center justify-between rounded-xl bg-[#f0f6f3] px-3.5 py-2.5 text-sm font-bold text-[#075664] transition-colors hover:bg-[#e1eeea]"
                          onClick={() => setActiveDropdown(null)}
                        >
                          <span>{navT("allDestinations")}</span>
                          <span className="text-base leading-none">&rarr;</span>
                        </Link>
                        <div className="my-1.5 h-px bg-[#edf1ef]" />
                        <div className="flex flex-col gap-0.5" role="menu">
                          {displayDestinations.map((dest) => (
                            <Link
                              key={dest.id}
                              href={`/trips?destinationId=${dest.id}`}
                              onClick={() => setActiveDropdown(null)}
                              className="group flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium text-[#075664] transition-all hover:bg-[#f0f6f3] hover:text-[#087D89]"
                            >
                              <span className="flex items-center gap-2">
                                <MapPin
                                  size={14}
                                  className="text-[#75B9BA] transition-colors group-hover:text-[#075664]"
                                />
                                <span>{dest.name.trim()}</span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative flex items-center py-2 text-[15px] transition-colors ${
                  isActive
                    ? "font-bold text-[#F2B632]"
                    : "font-medium text-[#075664] hover:text-[#087D89]"
                }`}
              >
                <span>{navT(item.labelKey)}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[4px] rounded-full bg-[#F2B632]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Cluster: Globe | Cart */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <LanguageSwitcher />

          <span
            aria-hidden="true"
            className="h-6 sm:h-7 w-px bg-[#075664]/50"
          />

          <Link
            href="/cart"
            className="relative flex size-10 sm:size-11 items-center justify-center rounded-full border border-[#075664] bg-transparent lg:bg-white text-[#075664] transition-colors hover:bg-[#075664] hover:text-white"
            aria-label={headerT("openCart")}
          >
            <ShoppingCart size={19} strokeWidth={1.7} />
            {mounted && cartItemsCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#F2B632] text-[11px] font-bold text-[#075664] shadow-sm">
                {cartItemsCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile & Tablet Horizontal Scrollable Navigation Row */}
      <div className="relative lg:hidden" ref={mobileDropdownRef}>
        <nav
          className="flex items-center gap-6 overflow-x-auto no-scrollbar px-5 sm:px-8 pb-3 pt-1"
          aria-label={headerT("mobileNavigation")}
        >
          {navItems.map((item) => {
            const isActive = isActiveHref(item.href);

            if (item.hasMenu) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setMobileDropdownOpen((prev) => !prev)}
                  className={`relative flex shrink-0 items-center gap-1 pb-2.5 text-[15px] whitespace-nowrap transition-colors cursor-pointer ${
                    isActive || mobileDropdownOpen
                      ? "font-bold text-[#F2B632]"
                      : "font-medium text-[#075664]"
                  }`}
                >
                  <span>{navT(item.labelKey)}</span>
                  <ChevronDown
                    size={14}
                    strokeWidth={2.2}
                    className={`transition-transform duration-200 ${
                      mobileDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[4px] rounded-full bg-[#F2B632]"
                    />
                  )}
                </button>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative shrink-0 pb-2.5 text-[15px] whitespace-nowrap transition-colors ${
                  isActive
                    ? "font-bold text-[#F2B632]"
                    : "font-medium text-[#075664]"
                }`}
              >
                <span>{navT(item.labelKey)}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[4px] rounded-full bg-[#F2B632]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Destinations Dropdown (outside overflow-x-auto so it is never clipped) */}
        <AnimatePresence>
          {mobileDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="absolute left-5 right-5 top-full z-50 mt-1 overflow-hidden rounded-2xl border border-[#dfe9e6] bg-white p-2 shadow-[0_12px_36px_rgba(6,62,66,0.14)]"
            >
              <Link
                href="/experiences"
                className="flex items-center justify-between rounded-xl bg-[#f0f6f3] px-3.5 py-2.5 text-sm font-bold text-[#075664]"
                onClick={() => setMobileDropdownOpen(false)}
              >
                <span>{navT("allDestinations")}</span>
                <span className="text-base leading-none">&rarr;</span>
              </Link>
              <div className="my-1.5 h-px bg-[#edf1ef]" />
              <div className="flex flex-col gap-0.5" role="menu">
                {displayDestinations.map((dest) => (
                  <Link
                    key={dest.id}
                    href={`/trips?destinationId=${dest.id}`}
                    onClick={() => setMobileDropdownOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium text-[#075664] hover:bg-[#f0f6f3]"
                  >
                    <MapPin size={14} className="text-[#75B9BA]" />
                    <span>{dest.name.trim()}</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
