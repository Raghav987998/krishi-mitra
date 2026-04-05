import { router } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import AppButton from "../src/components/common/AppButton";
import AppCard from "../src/components/common/AppCard";
import AppText from "../src/components/common/AppText";
import ScreenWrapper from "../src/components/common/ScreenWrapper";
import ThemeLanguageRow from "../src/components/common/ThemeLanguageRow";

import { spacing } from "../src/constants/spacing";
import { useTranslation } from "../src/hooks/useTranslation";
import { useAppStore } from "../src/store/appStore";

export default function WelcomeScreen() {
  const { t } = useTranslation();

  const language = useAppStore((s) => s.language);
  const hasSelectedLanguage = !!language;

  return (
    <ScreenWrapper>
      <ThemeLanguageRow />

      <View style={styles.container}>
        <AppCard style={styles.card}>
          <AppText style={styles.title}>{t("welcomeTitle")}</AppText>
          <AppText style={styles.subtitle}>{t("welcomeDesc")}</AppText>

          {!hasSelectedLanguage && (
            <AppButton
              title={t("chooseLanguage")}
              onPress={() => router.push("/language-select")}
            />
          )}

          <AppButton
            title={t("login")}
            onPress={() => router.push("/login")}
          />

          <AppButton
            title={t("signup")}
            variant="secondary"
            onPress={() => router.push("/signup")}
          />
        </AppCard>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  card: {
    gap: spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
});