import { useAppStore } from "../store/appStore";

import en from "../locales/en";
import hi from "../locales/hi";
import mr from "../locales/mr";
import pa from "../locales/pa";
import te from "../locales/te";

type TranslationSchema = typeof en;
type LanguageKey = "en" | "hi" | "mr" | "pa" | "te";

export const useTranslation = () => {
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);

  const translations: Record<LanguageKey, TranslationSchema> = {
    en,
    hi: hi as TranslationSchema,
    mr: mr as TranslationSchema,
    pa: pa as TranslationSchema,
    te: te as TranslationSchema,
  };

  const t = (key: keyof TranslationSchema): string => {
    return translations[language]?.[key] ?? translations.en[key] ?? String(key);
  };

  return {
    t,
    language,
    setLanguage, // ✅ IMPORTANT
  };
};