import en from "./en";
import hi from "./hi";
import mr from "./mr";
import pa from "./pa";
import te from "./te";

export const translations = {
  en,
  hi,
  mr,
  pa,
  te,
};

export type TranslationKey = keyof typeof en;