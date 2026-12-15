"use client";

import {
  CalendarCheck,
  Car,
  LayoutDashboard,
  Loader2,
  LogOut,
  MapPinned,
  CircleHelp,
  Images,
  ImageIcon,
  Menu,
  Newspaper,
  MessageSquareText,
  PanelLeftClose,
  PanelLeftOpen,
  Tags,
  Route,
  Settings,
  Ticket,
  X,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound, usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { ensureAdminSession } from "@/src/features/admin/auth/api";
import { getUserFromSession } from "@/src/features/admin/auth/storage";
import { useLogoutMutation } from "@/src/features/admin/auth/hooks";
import type { AuthSession } from "@/src/features/admin/auth/types";
import {
  TransferAdminNav,
  transferAdminRouteSet,
} from "@/src/features/admin/transfers/transfer-admin-nav";

const authRoutes = new Set([
  "/admin/login",
  "/admin/forgot-password",
  "/admin/reset-password",
]);

const navItems = [
  {
    href: "/admin/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/destinations",
    label: "Destinations",
    icon: MapPinned,
  },
  {
    href: "/admin/faq",
    label: "FAQ",
    icon: CircleHelp,
  },
  {
    href: "/admin/trip-types",
    label: "Trip Types",
    icon: Tags,
  },
  {
    href: "/admin/trips",
    label: "Trips",
    icon: Route,
  },
  {
    href: "/admin/promo-codes",
    label: "Promo Codes",
    icon: Ticket,
  },
  {
    href: "/admin/bookings",
    label: "Bookings",
    icon: CalendarCheck,
  },
  {
    href: "/admin/transfer-bookings",
    label: "Transfers",
    icon: Car,
  },
  {
    href: "/admin/reviews",
    label: "Trip Reviews",
    icon: MessageSquareText,
  },
  {
    href: "/admin/reviews-project",
    label: "Project Reviews",
    icon: MessageSquareText,
  },
  {
    href: "/admin/blogs",
    label: "Blogs",
    icon: Newspaper,
  },
  {
    href: "/admin/gallery",
    label: "Gallery",
    icon: Images,
  },
  {
    href: "/admin/hero-images",
    label: "Hero Images",
    icon: ImageIcon,
  },
  {
    href: "/admin/settings",
    label: "Settings",
    icon: Settings,
  },
  {
    href: "/admin/users",
    label: "Admin / Users",
    icon: Users,
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const logoutMutation = useLogoutMutation();
  const [sessionState, setSessionState] = useState<{
    pathname: string;
    session: AuthSession | null;
  } | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

  const isAuthRoute = useMemo(() => authRoutes.has(pathname), [pathname]);
  const isCheckingCurrentRoute = sessionState?.pathname !== pathname;
  const session = isCheckingCurrentRoute
    ? undefined
    : sessionState?.session;

  useEffect(() => {
    let isMounted = true;

    if (isAuthRoute) {
      ensureAdminSession().then((activeSession) => {
        if (!isMounted) {
          return;
        }

        if (activeSession) {
          setSessionState({ pathname, session: activeSession });
          router.replace("/admin/dashboard");
        } else {
          setSessionState({ pathname, session: null });
        }
      });

      return;
    }

    ensureAdminSession().then((activeSession) => {
      if (!isMounted) {
        return;
      }

      if (!activeSession) {
        setSessionState({ pathname, session: null });
        return;
      }

      setSessionState({ pathname, session: activeSession });
    });

    return () => {
      isMounted = false;
    };
  }, [isAuthRoute, pathname, router]);

  function handleLogout() {
    logoutMutation.mutate(undefined, {
      onSettled: () => {
        router.replace("/admin/login");
      },
    });
  }

  if (isAuthRoute) {
    if (session === null) {
      return <main className="min-h-screen flex-1">{children}</main>;
    }

    return <AdminSessionLoader />;
  }

  if (session === undefined) {
    return <AdminSessionLoader />;
  }

  if (session === null) {
    notFound();
  }

  return (
    <div className="h-screen h-dvh w-full overflow-hidden bg-[#F7F8FC]">
      {!isDesktopCollapsed ? (
        <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-[280px] lg:flex-col lg:border-r lg:border-black/5 lg:bg-white lg:px-5 lg:py-6">
          <AdminSidebar
            isLoggingOut={logoutMutation.isPending}
            onCollapseDesktop={() => setIsDesktopCollapsed(true)}
            onNavigate={() => setIsMobileOpen(false)}
            onLogout={handleLogout}
            pathname={pathname}
            role={session?.role}
            userName={getUserFromSession(session).name}
            userEmail={getUserFromSession(session).email}
          />
        </aside>
      ) : null}

      {isMobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close admin menu"
            className="absolute inset-0 bg-black/35"
            onClick={() => setIsMobileOpen(false)}
            type="button"
          />
          <aside className="relative flex h-full w-[280px] flex-col bg-white px-5 py-6 shadow-2xl">
            <AdminSidebar
              isLoggingOut={logoutMutation.isPending}
              onNavigate={() => setIsMobileOpen(false)}
              onLogout={handleLogout}
              pathname={pathname}
              role={session?.role}
              userName={getUserFromSession(session).name}
              userEmail={getUserFromSession(session).email}
            />
          </aside>
        </div>
      ) : null}

      <div
        className={`flex h-full min-w-0 flex-1 flex-col overflow-hidden ${
          !isDesktopCollapsed ? "lg:pl-[280px]" : ""
        }`}
      >
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-black/5 bg-white px-4 sm:px-6 lg:hidden">
          <Link href="/" aria-label="Go to website" className="flex items-center gap-2.5">
            <Image
              src="/logo.svg"
              alt="Tiaa Tours"
              width={38}
              height={38}
              unoptimized
              className="size-[48px] object-contain"
            />
          </Link>
          <button
            aria-label={isMobileOpen ? "Close admin menu" : "Open admin menu"}
            className="grid size-10 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)]"
            onClick={() => setIsMobileOpen((current) => !current)}
            type="button"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </header>

        {isDesktopCollapsed ? (
          <div className="hidden shrink-0 items-center border-b border-black/5 bg-white px-6 py-2.5 lg:flex">
            <button
              type="button"
              onClick={() => setIsDesktopCollapsed(false)}
              aria-label="Show sidebar"
              className="inline-flex items-center gap-2 rounded-lg border border-black/10 px-3 py-1.5 text-xs font-bold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
            >
              <PanelLeftOpen size={16} />
              <span>Show Sidebar</span>
            </button>
          </div>
        ) : null}

        <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {transferAdminRouteSet.has(pathname) ? (
            <TransferAdminNav pathname={pathname} />
          ) : null}
          {children}
        </main>
      </div>
    </div>
  );
}

function AdminSessionLoader() {
  return (
    <main className="grid min-h-screen flex-1 place-items-center bg-[#FAFAFA] text-[var(--color-deep-ocean)]">
      <div className="flex items-center gap-3 text-base font-semibold">
        <Loader2 className="animate-spin text-[var(--color-ocean)]" size={22} />
        <span>Checking session</span>
      </div>
    </main>
  );
}

function AdminSidebar({
  isLoggingOut,
  onCollapseDesktop,
  onNavigate,
  onLogout,
  pathname,
  role,
  userName,
  userEmail,
}: {
  isLoggingOut: boolean;
  onCollapseDesktop?: () => void;
  onNavigate: () => void;
  onLogout: () => void;
  pathname: string;
  role?: string;
  userName?: string | undefined;
  userEmail?: string | undefined;
}) {
  return (
    <>
      <div className="shrink-0">
        <div className="flex items-start justify-between gap-2">
          <Link href="/" aria-label="Go to website" className="flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="Tiaa Tours"
              width={44}
              height={44}
              unoptimized
              className="size-[64px] object-contain"
            />
          </Link>
          {onCollapseDesktop ? (
            <button
              type="button"
              onClick={onCollapseDesktop}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="hidden size-8 shrink-0 place-items-center rounded-lg border border-black/10 text-[var(--color-muted)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)] lg:grid"
            >
              <PanelLeftClose size={16} />
            </button>
          ) : null}
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-ocean)]">Admin panel</p>
        <p className="mt-1 truncate text-sm text-[var(--color-deep-ocean)]">
          {userName ?? userEmail ?? role ?? "Admin"}
        </p>
      </div>

      <nav className="mt-6 flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto overscroll-contain pr-1" aria-label="Admin">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/admin/transfer-bookings"
              ? transferAdminRouteSet.has(pathname)
              : pathname === item.href;

          return (
            <Link
              className={`flex h-10 shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition ${isActive
                ? "bg-[var(--color-ocean)] text-white shadow-sm shadow-orange-500/20"
                : "text-[var(--color-muted)] hover:bg-orange-50/60 hover:text-[var(--color-ocean)]"
                }`}
              href={item.href}
              key={item.href}
              onClick={onNavigate}
            >
              <Icon size={18} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <button
        className="mt-4 flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-black/10 px-3 text-sm font-bold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)] disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isLoggingOut}
        onClick={onLogout}
        type="button"
      >
        {isLoggingOut ? (
          <Loader2 className="animate-spin" size={18} />
        ) : (
          <LogOut size={18} />
        )}
        <span>Logout</span>
      </button>
    </>
  );
}
