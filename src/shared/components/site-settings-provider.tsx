"use client";

import { createContext, useContext, type ReactNode } from "react";

import {
  getSiteSetting,
  type SiteSettings,
} from "@/src/shared/config/site-settings";

const SiteSettingsContext = createContext<SiteSettings | null>(null);

export function SiteSettingsProvider({
  children,
  settings,
}: {
  children: ReactNode;
  settings: SiteSettings | null;
}) {
  return (
    <SiteSettingsContext.Provider value={settings}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}

export function useSiteSetting(key: string) {
  return getSiteSetting(useSiteSettings(), key);
}
