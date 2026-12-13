"use client";

import { createContext, useContext } from "react";
import type { LightboxItem } from "@/components/LightboxModal";

export type SiteChromeValue = {
  openEnquiry: (
    formTitle?: string,
    options?: { isRegister?: boolean; trigger?: HTMLButtonElement | null }
  ) => void;
  openLightbox: (
    items: LightboxItem[],
    index: number,
    trigger: HTMLElement | null
  ) => void;
  openVideo: () => void;
};

const SiteChromeContext = createContext<SiteChromeValue | null>(null);

export function SiteChromeProvider({
  value,
  children,
}: {
  value: SiteChromeValue;
  children: React.ReactNode;
}) {
  return (
    <SiteChromeContext.Provider value={value}>
      {children}
    </SiteChromeContext.Provider>
  );
}

export function useSiteChrome(): SiteChromeValue {
  const value = useContext(SiteChromeContext);
  if (!value) {
    throw new Error("useSiteChrome must be used within SiteChromeProvider");
  }
  return value;
}

export function useSiteChromeOptional(): SiteChromeValue | null {
  return useContext(SiteChromeContext);
}
