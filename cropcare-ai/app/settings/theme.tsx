import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";

import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { useTranslation } from "../../src/hooks/useTranslation";
import { ThemeMode, useAppStore } from "../../src/store/appStore";

const themeOptions: { key: ThemeMode; labelKey: "light" | "dark" | "system" }[] =
  [
    { key: "light", labelKey: "light" },
    { key: "dark", labelKey: "dark" },
    { key: "system", labelKey: "system" },
  ];

export default function ThemeScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();

  const themeMode = useAppStore((s) => s.themeMode);
  const setThemeMode = useAppStore((s) => s.setThemeMode);

  const applyTheme = (mode: ThemeMode) => {
    setThemeMode(mode);
    router.back();
  };

  return (
    <ScreenWrapper>
      <AppHeader title={t("changeTheme")} showBack />

      <View style={styles.container}>
        {themeOptions.map((item) => {
          const isSelected = themeMode === item.key;

          return (
            <Pressable
              key={item.key}
              onPress={() => applyTheme(item.key)}
              style={[
                styles.option,
                {
                  backgroundColor: isSelected
                    ? theme.colors.primarySoft
                    : theme.colors.card,
                  borderColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.border,
                },
              ]}
            >
              <AppText style={styles.optionText}>
                {t(item.labelKey)}
              </AppText>

              <View
                style={[
                  styles.radioOuter,
                  {
                    borderColor: isSelected
                      ? theme.colors.primary
                      : theme.colors.border,
                  },
                ]}
              >
                {isSelected && (
                  <View
                    style={[
                      styles.radioInner,
                      { backgroundColor: theme.colors.primary },
                    ]}
                  />
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
    padding: spacing.md,
  },
  option: {
    borderWidth: 1.5,
    borderRadius: 18,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  optionText: {
    fontSize: 16,
    fontWeight: "800",
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});