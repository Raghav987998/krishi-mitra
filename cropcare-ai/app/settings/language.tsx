import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { useTranslation } from "../../src/hooks/useTranslation";
import { AppLanguage, useAppStore } from "../../src/store/appStore";

const languageOptions: {
  key: AppLanguage;
  label: string;
  nativeLabel: string;
}[] = [
  { key: "en", label: "English", nativeLabel: "English" },
  { key: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
  { key: "pa", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ" },
  { key: "mr", label: "Marathi", nativeLabel: "मराठी" },
  { key: "te", label: "Telugu", nativeLabel: "తెలుగు" },
];

export default function LanguageScreen() {
  const theme = useAppTheme();
  const { t, language } = useTranslation();
  const setLanguage = useAppStore((s) => s.setLanguage);

  const applyLanguage = (lang: AppLanguage) => {
    setLanguage(lang);
    router.back();
  };

  return (
    <ScreenWrapper>
      <AppHeader title={t("changeLanguage")} showBack />

      <View style={styles.container}>
        {languageOptions.map((item) => {
          const isSelected = language === item.key;

          return (
            <Pressable
              key={item.key}
              onPress={() => applyLanguage(item.key)}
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
              <View style={styles.optionTextWrap}>
                <AppText style={styles.optionTitle}>{item.nativeLabel}</AppText>
                <AppText
                  style={[
                    styles.optionSubtitle,
                    { color: theme.colors.subtext },
                  ]}
                >
                  {item.label}
                </AppText>
              </View>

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
                {isSelected ? (
                  <View
                    style={[
                      styles.radioInner,
                      { backgroundColor: theme.colors.primary },
                    ]}
                  />
                ) : null}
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
  },
  option: {
    borderWidth: 1.5,
    borderRadius: 18,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  optionTextWrap: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 17,
    fontWeight: "800",
  },
  optionSubtitle: {
    fontSize: 13,
    marginTop: 4,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: spacing.md,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});