import { router } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import AppButton from "../src/components/common/AppButton";
import AppHeader from "../src/components/common/AppHeader";
import ScreenWrapper from "../src/components/common/ScreenWrapper";

import { spacing } from "../src/constants/spacing";
import { useTranslation } from "../src/hooks/useTranslation";
import { useAppStore } from "../src/store/appStore";

export default function LanguageSelectScreen() {
  const setLanguage = useAppStore((s) => s.setLanguage);
  const { t } = useTranslation();

  const handleSelect = (lang: "en" | "hi" | "pa" | "mr" | "te") => {
    setLanguage(lang);

    // safer navigation
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)/home");
    }
  };

  return (
    <ScreenWrapper scroll>
      <AppHeader title={t("chooseLanguage")} showBack />

      <View style={styles.container}>
        <AppButton title="English" onPress={() => handleSelect("en")} />

        <AppButton
          title="हिन्दी"
          onPress={() => handleSelect("hi")}
          variant="secondary"
        />

        <AppButton
          title="ਪੰਜਾਬੀ"
          onPress={() => handleSelect("pa")}
          variant="outline"
        />

        <AppButton
          title="मराठी"
          onPress={() => handleSelect("mr")}
          variant="secondary"
        />

        <AppButton
          title="తెలుగు"
          onPress={() => handleSelect("te")}
          variant="outline"
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
    padding: spacing.md,
  },
});