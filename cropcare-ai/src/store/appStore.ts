import AsyncStorage from "@react-native-async-storage/async-storage";
import { Appearance } from "react-native";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type AppLanguage = "en" | "hi" | "mr" | "pa" | "te";
export type ThemeMode = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

type AppState = {
  language: AppLanguage;
  themeMode: ThemeMode;
  hasSelectedLanguage: boolean;

  setLanguage: (language: AppLanguage) => void;
  setThemeMode: (mode: ThemeMode) => void;

  getResolvedTheme: () => ResolvedTheme;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      language: "en",
      themeMode: "system",
      hasSelectedLanguage: false,

      setLanguage: (language) =>
        set({
          language,
          hasSelectedLanguage: true,
        }),

      setThemeMode: (mode) =>
        set({
          themeMode: mode,
        }),

      getResolvedTheme: () => {
        const mode = get().themeMode;

        if (mode === "system") {
          return Appearance.getColorScheme() === "dark" ? "dark" : "light";
        }

        return mode;
      },
    }),
    {
      name: "cropcare-app-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        language: state.language,
        themeMode: state.themeMode,
        hasSelectedLanguage: state.hasSelectedLanguage,
      }),
    }
  )
);