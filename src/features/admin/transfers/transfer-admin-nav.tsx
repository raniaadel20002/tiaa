"use client";

import {
  Calculator,
  Car,
  ClipboardList,
  DollarSign,
  Flag,
  Globe,
  MapPin,
} from "lucide-react";
import Link from "next/link";

export const transferAdminRoutes = [
  {
    href: "/admin/transfer-bookings",
    label: "Bookings",
    icon: ClipboardList,
  },
  {
    href: "/admin/country-transfers",
    label: "Countries",
    icon: Globe,
  },
  {
    href: "/admin/transfer-from-locations",
    label: "From Locations",
    icon: MapPin,
  },
  {
    href: "/admin/transfer-to-locations",
    label: "To Locations",
    icon: Flag,
  },
  {
    href: "/admin/vehicle-type-transfers",
    label: "Vehicle Types",
    icon: Car,
  },
  {
    href: "/admin/transfer-vehicle-prices",
    label: "Vehicle Prices",
    icon: DollarSign,
  },
] as const;

export const transferAdminRouteSet = new Set<string>(
  transferAdminRoutes.map((route) => route.href),
);

export function TransferAdminNav({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label="Transfer administration"
      className="mb-6 rounded-2xl border border-[#075664]/10 bg-white p-2 shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
    >
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-7">
        {transferAdminRoutes.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                isActive
                  ? "bg-[var(--color-deep-ocean)] text-white shadow-xs"
                  : "text-[var(--color-deep-ocean)]/70 hover:bg-[#F7F8FC] hover:text-[var(--color-deep-ocean)]"
              }`}
            >
              <Icon
                size={15}
                className={
                  isActive ? "text-[#F2B632]" : "text-[var(--color-ocean)]"
                }
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
