import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import * as en from "./profile";
import * as fr from "./profile.fr";

export const CONTENT = { en, fr };
export type Lang = keyof typeof CONTENT;

const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "fr") setLangState(saved);
      else if (navigator.language.toLowerCase().startsWith("fr")) setLangState("fr");
    } catch {
      // Storage may be unavailable; keep the default language.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (nextLang: Lang) => {
    setLangState(nextLang);
    try {
      localStorage.setItem("lang", nextLang);
    } catch {
      // The language still changes for the current page view.
    }
  };

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
export const useContent = () => CONTENT[useLang().lang];
