import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { radius, spacing } from "../../constants/spacing";
import { useAppTheme } from "../../hooks/useAppTheme";
import { useTranslation } from "../../hooks/useTranslation";
import AppText from "./AppText";

export default function ThemeLanguageRow() {
  const theme = useAppTheme();
  const { t, language } = useTranslation();

  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => router.push("/settings/language")}
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <AppText style={[styles.label, { color: theme.colors.text }]}>
          {t("changeLanguage")}
        </AppText>
        <AppText style={[styles.value, { color: theme.colors.subtext }]}>
          {String(language).toUpperCase()}
        </AppText>
      </Pressable>

      <Pressable
        onPress={() => router.push("/settings/theme")}
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <AppText style={[styles.label, { color: theme.colors.text }]}>
          {t("changeTheme")}
        </AppText>
        <AppText style={[styles.value, { color: theme.colors.subtext }]}>
          Theme
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 4,
  },
  value: {
    fontSize: 12,
    fontWeight: "600",
  },
});