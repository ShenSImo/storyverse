import { useCallback } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Locale } from "../data/types";
import type { Dictionary, Vars } from "./types";
import { en } from "./strings/en";
import { zh } from "./strings/zh";

export type StringKey = keyof typeof en;

export const LOCALES: { id: Locale; short: string; label: string; htmlLang: string }[] = [
  { id: "en", short: "EN", label: "English", htmlLang: "en" },
  { id: "zh", short: "中文", label: "简体中文", htmlLang: "zh-CN" },
];

const dictionaries: Record<Locale, Dictionary> = { en, zh };

const browserDefault = (): Locale =>
  typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("zh") ? "zh" : "en";

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

/** The chosen language, remembered across visits. */
export const useLocaleStore = create<LocaleState>()(
  persist((set) => ({ locale: browserDefault(), setLocale: (locale) => set({ locale }) }), { name: "storyverse-locale" }),
);

export const useLocale = () => useLocaleStore((s) => s.locale);

export function translate(locale: Locale, key: StringKey, vars: Vars = {}): string {
  const entry = dictionaries[locale][key] ?? en[key];
  if (typeof entry === "function") return entry(vars);
  return entry.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? ""));
}

/** `const t = useT(); t("chars.title")` */
export function useT() {
  const locale = useLocale();
  return useCallback((key: StringKey, vars?: Vars) => translate(locale, key, vars), [locale]);
}

export type Translate = ReturnType<typeof useT>;
