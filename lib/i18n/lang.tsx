"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Lang } from "./types";
export type { Lang };

const STORAGE_KEY = "turkey:lang";

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
};

const Ctx = createContext<LangCtx>({
  lang: "en",
  setLang: () => {},
  toggle: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Hydrate from localStorage after mount (avoids SSR mismatch).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved === "en" || saved === "zh") setLangState(saved);
    } catch {
      /* ignore */
    }
  }, []);

  // Keep <html lang> in sync for a11y / correct CJK rendering.
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  };

  const toggle = () => setLang(lang === "en" ? "zh" : "en");

  return (
    <Ctx.Provider value={{ lang, setLang, toggle }}>{children}</Ctx.Provider>
  );
}

export function useLang() {
  return useContext(Ctx);
}

/** Pick one of two values by current language. */
export function pick<T>(lang: Lang, en: T, zh: T): T {
  return lang === "zh" ? zh : en;
}
