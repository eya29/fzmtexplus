import { useEffect, useMemo, useState } from "react";
import { languages, siteContent } from "../data/siteContent.js";
import { LanguageContext } from "./languageContextObject.js";
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem("fzmtex-language");
      return languages.some((item) => item.code === saved) ? saved : "en";
    } catch {
      return "en";
    }
  });
  const direction = languages.find((item) => item.code === language).direction;
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    try {
      localStorage.setItem("fzmtex-language", language);
    } catch {
      /* Storage is optional. */
    }
  }, [direction, language]);
  const value = useMemo(
    () => ({ language, setLanguage, text: siteContent[language] }),
    [language],
  );
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
