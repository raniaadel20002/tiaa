"use client";

import Image from "next/image";
import { ChevronDown, MapPin, Menu, ShoppingCart, X } from "lucide-react";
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
  const [activeDropdown, setActiveDropdown] = useState<"destinations" | null>(
    null,
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDestinationsOpen, setMobileDestinationsOpen] = useState(false);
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
  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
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

  // Close menus on outside click or Escape key
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setActiveDropdown(null);
      }
      if (headerRef.current && !headerRef.current.contains(target)) {
        setMobileMenuOpen(false);
        setMobileDestinationsOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
        setMobileDestinationsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function isActiveHref(href: string) {
    if (href === "/") return pathname === "/";
    return href.startsWith("/") && pathname.startsWith(href);
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false);
    setMobileDestinationsOpen(false);
  }

  const headerPositionClass = isHomePage
    ? "fixed top-0 left-0 right-0"
    : "sticky top-0";
  const headerSurfaceClass =
    isHomePage && !isScrolled && !mobileMenuOpen
      ? "bg-transparent"
      : "bg-white/95 backdrop-blur-md border-b border-[#edf1ef] shadow-[0_4px_20px_rgba(6,62,66,0.06)]";

  return (
    <motion.header
      ref={headerRef}
      initial={false}
      animate={entranceControls}
      variants={headerEntranceVariants}
      className={`${headerPositionClass} z-50 w-full transition-colors duration-200 ${headerSurfaceClass}`}
    >
      {/* Top Row: Logo, Desktop Nav, Language + Cart + Mobile Toggle */}
      <div className="mx-auto flex h-[68px] w-full max-w-[1392px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:gap-5 sm:px-8 lg:h-[88px] lg:gap-6 lg:px-12">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={closeMobileMenu}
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
            className="h-[40px] w-auto object-contain sm:h-[48px] lg:h-[54px]"
          />
        </Link>

        {/* Desktop Primary Navigation */}
        <nav
          className="hidden items-center gap-5 lg:flex xl:gap-8"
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
                    className={`group relative flex cursor-pointer items-center gap-1 whitespace-nowrap py-2 text-[14px] transition-colors xl:text-[15px] ${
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
                        className="absolute left-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-[#dfe9e6] bg-white p-2 shadow-[0_12px_36px_rgba(6,62,66,0.12)]"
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
                className={`relative flex items-center whitespace-nowrap py-2 text-[14px] transition-colors xl:text-[15px] ${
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

        {/* Right Utility Cluster: Globe | Cart + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
          <LanguageSwitcher />

          <span
            aria-hidden="true"
            className="h-6 w-px bg-[#075664]/40 sm:h-7"
          />

          <Link
            href="/cart"
            onClick={closeMobileMenu}
            className="relative flex size-10 items-center justify-center rounded-full border border-[#075664] bg-white/90 text-[#075664] transition-colors hover:bg-[#075664] hover:text-white sm:size-11"
            aria-label={headerT("openCart")}
          >
            <ShoppingCart size={19} strokeWidth={1.7} />
            {mounted && cartItemsCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#F2B632] text-[11px] font-bold text-[#075664] shadow-sm">
                {cartItemsCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? headerT("closeMenu") : headerT("openMenu")
            }
            className="flex size-10 items-center justify-center rounded-full border border-[#075664] bg-white/90 text-[#075664] transition-colors hover:bg-[#075664] hover:text-white sm:size-11 lg:hidden"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#edf1ef] bg-white/98 backdrop-blur-md shadow-[0_18px_40px_rgba(6,62,66,0.12)] lg:hidden"
          >
            <nav
              aria-label={headerT("mobileNavigation")}
              className="mx-auto flex max-h-[calc(100dvh-76px)] w-full max-w-[1392px] flex-col gap-1 overflow-y-auto px-4 py-4 sm:px-8"
            >
              {navItems.map((item) => {
                const isActive = isActiveHref(item.href);

                if (item.hasMenu) {
                  return (
                    <div key={item.label} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileDestinationsOpen((prev) => !prev)
                        }
                        aria-expanded={mobileDestinationsOpen}
                        className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[15px] transition-colors ${
                          isActive || mobileDestinationsOpen
                            ? "bg-[#f0f6f3] font-bold text-[#075664]"
                            : "font-medium text-[#075664] hover:bg-[#f6f7f3]"
                        }`}
                      >
                        <span>{navT(item.labelKey)}</span>
                        <ChevronDown
                          size={16}
                          strokeWidth={2.2}
                          className={`transition-transform duration-200 ${
                            mobileDestinationsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {mobileDestinationsOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.16, ease: "easeOut" }}
                            className="overflow-hidden pl-3 pt-1"
                          >
                            <div className="flex flex-col gap-1 border-l-2 border-[#8ED5D6] pl-3">
                              <Link
                                href="/experiences"
                                onClick={closeMobileMenu}
                                className="flex min-h-[40px] items-center justify-between rounded-xl bg-[#f0f6f3] px-3 py-2 text-sm font-bold text-[#075664]"
                              >
                                <span>{navT("allDestinations")}</span>
                                <span aria-hidden="true">&rarr;</span>
                              </Link>
                              {displayDestinations.map((dest) => (
                                <Link
                                  key={dest.id}
                                  href={`/trips?destinationId=${dest.id}`}
                                  onClick={closeMobileMenu}
                                  className="flex min-h-[40px] items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#075664] hover:bg-[#f6f7f3]"
                                >
                                  <MapPin
                                    size={14}
                                    className="shrink-0 text-[#75B9BA]"
                                  />
                                  <span>{dest.name.trim()}</span>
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
                    onClick={closeMobileMenu}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${
                      isActive
                        ? "bg-[#F2B632]/15 font-bold text-[#075664]"
                        : "font-medium text-[#075664] hover:bg-[#f6f7f3]"
                    }`}
                  >
                    <span>{navT(item.labelKey)}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full bg-[#F2B632]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
