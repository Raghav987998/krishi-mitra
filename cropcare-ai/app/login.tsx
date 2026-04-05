import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from "react-native";

import AppButton from "../src/components/common/AppButton";
import AppCard from "../src/components/common/AppCard";
import AppHeader from "../src/components/common/AppHeader";
import AppInput from "../src/components/common/AppInput";
import AppText from "../src/components/common/AppText";
import ScreenWrapper from "../src/components/common/ScreenWrapper";
import ThemeLanguageRow from "../src/components/common/ThemeLanguageRow";
import { spacing } from "../src/constants/spacing";
import { useAppTheme } from "../src/hooks/useAppTheme";
import { useTranslation } from "../src/hooks/useTranslation";
import { useAuthStore } from "../src/store/authStore";

export default function LoginScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();
  const login = useAuthStore((s) => s.login);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const cleanedPhone = useMemo(() => phone.replace(/\D/g, ""), [phone]);

  const isPhoneInvalid = cleanedPhone.length > 0 && cleanedPhone.length < 10;
  const isDisabled = cleanedPhone.length !== 10;

  const handleLogin = () => {
    login({
      name: name.trim() || "Farmer",
      phone: cleanedPhone,
    });

    router.replace("/(tabs)/home");
  };

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <ThemeLanguageRow />
      <AppHeader title={t("loginTitle")} showBack />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardView}
      >
        <View style={styles.container}>
          <View style={styles.topSection}>
            <AppText style={styles.title}>{t("welcomeTitle")}</AppText>
            <AppText
              style={[styles.subtitle, { color: theme.colors.subtext }]}
            >
              {t("welcomeDesc")}
            </AppText>
          </View>

          <AppCard style={styles.card}>
            <View
              style={[
                styles.badge,
                { backgroundColor: theme.colors.primarySoft },
              ]}
            >
              <AppText
                style={[styles.badgeText, { color: theme.colors.primary }]}
              >
                {t("login")}
              </AppText>
            </View>

            <AppText style={styles.sectionTitle}>{t("loginTitle")}</AppText>

            <AppText
              style={[styles.helperText, { color: theme.colors.subtext }]}
            >
              {t("appSubtitle")}
            </AppText>

            <View style={styles.formGroup}>
              <AppText style={styles.label}>{t("name")}</AppText>
              <AppInput
                placeholder={t("enterName")}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                returnKeyType="next"
              />
            </View>

            <View style={styles.formGroup}>
              <AppText style={styles.label}>{t("phone")}</AppText>
              <AppInput
                placeholder={t("enterPhone")}
                value={phone}
                onChangeText={(text) => setPhone(text.replace(/\D/g, ""))}
                keyboardType="phone-pad"
                maxLength={10}
                returnKeyType="done"
              />
              {isPhoneInvalid ? (
                <AppText
                  style={[styles.validationText, { color: theme.colors.danger }]}
                >
                  {t("phoneMustBe10Digits")}
                </AppText>
              ) : null}
            </View>

            <View style={styles.buttonGroup}>
              <AppButton
                title={t("login")}
                onPress={handleLogin}
                disabled={isDisabled}
              />

              <AppButton
                title={t("signup")}
                variant="secondary"
                onPress={() => router.push("/signup")}
              />
            </View>
          </AppCard>
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: spacing.xl,
  },
  keyboardView: {
    flex: 1,
  },
  container: {
    flex: 1,
    gap: spacing.lg,
  },
  topSection: {
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
  },
  card: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "800",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
  },
  helperText: {
    fontSize: 14,
    lineHeight: 20,
  },
  formGroup: {
    gap: spacing.xs,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
  },
  validationText: {
    fontSize: 12,
    marginTop: 4,
  },
  buttonGroup: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
});