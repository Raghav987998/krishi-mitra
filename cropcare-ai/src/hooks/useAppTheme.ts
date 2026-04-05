import { useColorScheme } from "react-native";
import { darkTheme, lightTheme } from "../constants/theme";
import { useAppStore } from "../store/appStore";

export const useAppTheme = () => {
  const systemTheme = useColorScheme();
  const themeMode = useAppStore((s) => s.themeMode);

  const resolvedTheme: "light" | "dark" =
    themeMode === "system"
      ? systemTheme === "dark"
        ? "dark"
        : "light"
      : themeMode;

  const theme = resolvedTheme === "dark" ? darkTheme : lightTheme;

  return {
    ...theme,
    themeMode,
    resolvedTheme,
    isDark: resolvedTheme === "dark",
  };
};