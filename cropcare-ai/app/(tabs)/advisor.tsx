import { router } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import AppButton from "../../src/components/common/AppButton";
import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { spacing } from "../../src/constants/spacing";
import { useTranslation } from "../../src/hooks/useTranslation";

export default function AdvisorTabScreen() {
  const { t } = useTranslation();

  return (
    <ScreenWrapper>
      <AppHeader title={t("advisor")} />

      <View style={styles.container}>
        <AppText style={styles.desc}>
          {t("askAdvisorDesc")}
        </AppText>

        <AppButton
          title={t("askAdvisor")}
          onPress={() => router.push("/advisor/chat")}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  desc: {
    fontSize: 14,
    lineHeight: 20,
  },
});