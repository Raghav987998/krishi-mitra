export type ThemeMode = "light" | "dark" | "system";

export type AppTheme = {
  mode: "light" | "dark";
  colors: {
    background: string;
    card: string;
    cardSoft: string;
    text: string;
    subtext: string;
    primary: string;
    primarySoft: string;
    border: string;
    inputBg: string;
    placeholder: string;
    danger: string;
    warning: string;
    success: string;
    white: string;
    black: string;
    shadow: string;
  };
};

export const lightTheme: AppTheme = {
  mode: "light",
  colors: {
    background: "#F4F7F5",
    card: "#FFFFFF",
    cardSoft: "#EEF6F0",
    text: "#102A1A",
    subtext: "#61786A",
    primary: "#2E7D32",
    primarySoft: "#E6F4EA",
    border: "#D7E3DA",
    inputBg: "#FFFFFF",
    placeholder: "#8A9A90",
    danger: "#D32F2F",
    warning: "#F59E0B",
    success: "#2E7D32",
    white: "#FFFFFF",
    black: "#000000",
    shadow: "rgba(16,42,26,0.08)",
  },
};

export const darkTheme: AppTheme = {
  mode: "dark",
  colors: {
    background: "#08120C",
    card: "#102019",
    cardSoft: "#13271D",
    text: "#ECFDF3",
    subtext: "#9DB0A4",
    primary: "#57C46A",
    primarySoft: "#173223",
    border: "#22412E",
    inputBg: "#102019",
    placeholder: "#7C9085",
    danger: "#FF6B6B",
    warning: "#FBBF24",
    success: "#57C46A",
    white: "#FFFFFF",
    black: "#000000",
    shadow: "rgba(0,0,0,0.25)",
  },
};