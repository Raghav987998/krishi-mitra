import { router } from "expo-router";
import React from "react";
import { Linking, Pressable, StyleSheet, View } from "react-native";

import AppButton from "../../src/components/common/AppButton";
import AppCard from "../../src/components/common/AppCard";
import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { useTranslation } from "../../src/hooks/useTranslation";
import { useAuthStore } from "../../src/store/authStore";

export default function ProfileScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleOpenWhatsApp = async () => {
    const url = "https://wa.me/911234567890";
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    }
  };

  const handleOpenMail = async () => {
    const url = "mailto:cropcareai.team@gmail.com";
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    }
  };

  const handleOpenLanguage = () => {
    router.push("/settings/language");
  };

  const handleOpenTheme = () => {
    router.push("/settings/theme");
  };

  const handleLogout = () => {
    logout();
    router.replace("/welcome");
  };

  return (
    <ScreenWrapper scroll>
      <AppHeader title={t("profile")} />

      <View style={styles.container}>
        <AppCard style={styles.profileHeroCard}>
          <View
            style={[
              styles.avatar,
              {
                backgroundColor: theme.colors.primarySoft,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <AppText style={[styles.avatarText, { color: theme.colors.primary }]}>
              {user?.name?.charAt(0)?.toUpperCase() || "F"}
            </AppText>
          </View>

          <View style={styles.heroContent}>
            <AppText style={styles.name}>
              {user?.name ?? t("profileTitle")}
            </AppText>

            <AppText style={[styles.subText, { color: theme.colors.subtext }]}>
              {user?.phone ?? "-"}
            </AppText>

            <AppText style={[styles.subText, { color: theme.colors.subtext }]}>
              {user?.city ?? t("city")}
            </AppText>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.sectionTitle}>{t("personalInfo")}</AppText>

          <View style={styles.infoRow}>
            <AppText style={styles.infoLabel}>{t("fullName")}</AppText>
            <AppText style={[styles.infoValue, { color: theme.colors.subtext }]}>
              {user?.name ?? "-"}
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <AppText style={styles.infoLabel}>{t("mobileNumber")}</AppText>
            <AppText style={[styles.infoValue, { color: theme.colors.subtext }]}>
              {user?.phone ?? "-"}
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <AppText style={styles.infoLabel}>{t("city")}</AppText>
            <AppText style={[styles.infoValue, { color: theme.colors.subtext }]}>
              {user?.city ?? "-"}
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <AppText style={styles.infoLabel}>{t("account")}</AppText>
            <AppText style={[styles.infoValue, { color: theme.colors.subtext }]}>
              {t("appTitle")}
            </AppText>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.sectionTitle}>{t("appSettings")}</AppText>

          <Pressable
            onPress={handleOpenLanguage}
            style={[
              styles.settingItem,
              {
                backgroundColor: theme.colors.cardSoft,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <View style={styles.settingLeft}>
              <AppText style={styles.settingTitle}>{t("changeLanguage")}</AppText>
              <AppText style={[styles.settingDesc, { color: theme.colors.subtext }]}>
                {t("currentLanguage")}: {t("language")}
              </AppText>
            </View>
            <AppText style={{ color: theme.colors.primary }}>›</AppText>
          </Pressable>

          <Pressable
            onPress={handleOpenTheme}
            style={[
              styles.settingItem,
              {
                backgroundColor: theme.colors.cardSoft,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <View style={styles.settingLeft}>
              <AppText style={styles.settingTitle}>{t("changeTheme")}</AppText>
              <AppText style={[styles.settingDesc, { color: theme.colors.subtext }]}>
                {t("currentTheme")}: {t("theme")}
              </AppText>
            </View>
            <AppText style={{ color: theme.colors.primary }}>›</AppText>
          </Pressable>

          <View style={styles.buttonGroup}>
            <AppButton title={t("changeLanguage")} onPress={handleOpenLanguage} />
            <AppButton
              title={t("changeTheme")}
              variant="secondary"
              onPress={handleOpenTheme}
            />
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.sectionTitle}>{t("aboutApp")}</AppText>

          <AppText style={[styles.infoText, { color: theme.colors.subtext }]}>
            {t("welcomeDesc")}
          </AppText>

          <View style={styles.infoRow}>
            <AppText style={styles.infoLabel}>{t("version")}</AppText>
            <AppText style={[styles.infoValue, { color: theme.colors.subtext }]}>
              1.0.0
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <AppText style={styles.infoLabel}>Platform</AppText>
            <AppText style={[styles.infoValue, { color: theme.colors.subtext }]}>
              React Native + Expo
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <AppText style={styles.infoLabel}>Purpose</AppText>
            <AppText style={[styles.infoValue, { color: theme.colors.subtext }]}>
              Smart Farming Assistance
            </AppText>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.sectionTitle}>{t("helpSupport")}</AppText>

          <AppText style={[styles.infoText, { color: theme.colors.subtext }]}>
            Connect with support team for technical help, app guidance, and
            assistance related to crop care features.
          </AppText>

          <View style={styles.buttonGroup}>
            <AppButton
              title="WhatsApp Support"
              variant="secondary"
              onPress={handleOpenWhatsApp}
            />
            <AppButton
              title="Email Support"
              variant="outline"
              onPress={handleOpenMail}
            />
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.sectionTitle}>{t("preferences")}</AppText>

          <View style={styles.quickInfoGrid}>
            <View
              style={[
                styles.quickInfoBox,
                {
                  backgroundColor: theme.colors.cardSoft,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <AppText style={styles.quickInfoTitle}>{t("language")}</AppText>
              <AppText style={[styles.quickInfoValue, { color: theme.colors.subtext }]}>
                {t("changeLanguage")}
              </AppText>
            </View>

            <View
              style={[
                styles.quickInfoBox,
                {
                  backgroundColor: theme.colors.cardSoft,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <AppText style={styles.quickInfoTitle}>{t("theme")}</AppText>
              <AppText style={[styles.quickInfoValue, { color: theme.colors.subtext }]}>
                {t("changeTheme")}
              </AppText>
            </View>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.sectionTitle}>Session</AppText>

          <AppText style={[styles.infoText, { color: theme.colors.subtext }]}>
            You are currently signed in to your KrishiMitra AI account.
          </AppText>

          <AppButton
            title={t("logout")}
            variant="outline"
            onPress={handleLogout}
          />
        </AppCard>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
  profileHeroCard: {
    gap: spacing.md,
    flexDirection: "row",
    alignItems: "center",
  },
  heroContent: {
    flex: 1,
    gap: 2,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "800",
  },
  card: {
    gap: spacing.sm,
  },
  name: {
    fontSize: 24,
    fontWeight: "800",
  },
  subText: {
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
    marginTop: 6,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: "700",
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    flex: 1,
    textAlign: "right",
  },
  buttonGroup: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  settingItem: {
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  settingLeft: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  settingDesc: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  quickInfoGrid: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  quickInfoBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.md,
    gap: 6,
  },
  quickInfoTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  quickInfoValue: {
    fontSize: 13,
    lineHeight: 18,
  },
});