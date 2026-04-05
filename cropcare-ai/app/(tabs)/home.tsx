import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Alert, Linking, Pressable, StyleSheet, View } from "react-native";

import AppButton from "../../src/components/common/AppButton";
import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { useTranslation } from "../../src/hooks/useTranslation";
import { useAuthStore } from "../../src/store/authStore";
import { getAdvisory } from "../../src/utils/advisory";

type QuickActionItem = {
  key: string;
  title: string;
  description: string;
  buttonLabel: string;
  icon: keyof typeof Ionicons.glyphMap;
  shortLabel: string;
  onPress: () => void;
  highlight?: boolean;
};

export default function HomeScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);

  const firstName = user?.name?.trim()?.split(" ")?.[0] || t("appTitle");

  const handleOpenWhatsApp = async () => {
    const phone = "911234567890";
    const message = encodeURIComponent(
      `${t("hello")} ${firstName}, ${t("whatsAppSupportDesc")}`
    );

    const appUrl = `whatsapp://send?phone=${phone}&text=${message}`;
    const webUrl = `https://wa.me/${phone}?text=${message}`;

    const canOpenApp = await Linking.canOpenURL(appUrl);

    if (canOpenApp) {
      await Linking.openURL(appUrl);
      return;
    }

    const canOpenWeb = await Linking.canOpenURL(webUrl);
    if (canOpenWeb) {
      await Linking.openURL(webUrl);
    }
  };

  const handleCallKrishiHelpline = async () => {
    const url = "tel:18001801551";
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    }
  };

  const handleSmartAdvisory = async () => {
    const disease = "rust";
    const advice = getAdvisory(disease);

    Alert.alert(
      "Smart Advisory",
      `Disease: ${disease}\n\nRecommended Spray:\n${advice}`
    );
  };

  const quickActions: QuickActionItem[] = [
    {
      key: "detect",
      title: t("detectDisease"),
      description: t("detectDiseaseDesc"),
      buttonLabel: t("detectDisease"),
      icon: "scan-outline",
      shortLabel: "AI",
      onPress: () => router.push("/detect/camera"),
      highlight: true,
    },
    {
      key: "advisor",
      title: t("askAdvisor"),
      description: t("askAdvisorDesc"),
      buttonLabel: t("advisor"),
      icon: "chatbubble-ellipses-outline",
      shortLabel: "AI",
      onPress: () => router.push("/advisor/chat"),
    },
    {
      key: "fields",
      title: t("myFields"),
      description: t("myFieldsDesc"),
      buttonLabel: t("fields"),
      icon: "leaf-outline",
      shortLabel: "FLD",
      onPress: () => router.push("/fields/field-detail"),
    },
    {
      key: "smart-advisory",
      title: "Smart Advisory",
      description: "Get spray suggestion for crop disease",
      buttonLabel: "Check Spray",
      icon: "bulb-outline",
      shortLabel: "NEW",
      onPress: handleSmartAdvisory,
    },
  ];

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <AppHeader title={t("home")} />

      <View
        style={[
          styles.heroCard,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
            shadowColor: theme.colors.shadow,
          },
        ]}
      >
        <View style={styles.heroTopRow}>
          <View
            style={[
              styles.heroBadge,
              { backgroundColor: theme.colors.primarySoft },
            ]}
          >
            <AppText
              style={[styles.heroBadgeText, { color: theme.colors.primary }]}
            >
              {t("homeTitle")}
            </AppText>
          </View>

          <View
            style={[
              styles.livePill,
              {
                backgroundColor: theme.colors.primarySoft,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <View
              style={[
                styles.liveDot,
                { backgroundColor: theme.colors.primary },
              ]}
            />
            <AppText style={[styles.liveText, { color: theme.colors.primary }]}>
              Live
            </AppText>
          </View>
        </View>

        <AppText style={styles.welcomeText}>
          {user?.name ? `${t("hello")}, ${firstName}` : t("appTitle")}
        </AppText>

        <AppText
          style={[
            styles.heroSubText,
            { color: theme.colors.subtext || theme.colors.text },
          ]}
        >
          {t("homeSubtitle")}
        </AppText>

        <View style={styles.heroStatsRow}>
          <View
            style={[
              styles.statBox,
              {
                backgroundColor: theme.colors.cardSoft || theme.colors.card,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Ionicons
              name="sparkles-outline"
              size={18}
              color={theme.colors.primary}
            />
            <AppText style={styles.statTitle}>{t("aiAdvice")}</AppText>
            <AppText
              style={[styles.statValue, { color: theme.colors.primary }]}
            >
              24/7
            </AppText>
          </View>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <AppText style={styles.sectionTitle}>{t("quickActions")}</AppText>
        <AppText
          style={[
            styles.sectionSubtitle,
            { color: theme.colors.subtext || theme.colors.text },
          ]}
        >
          {t("homeSubtitle")}
        </AppText>
      </View>

      <View style={styles.list}>
        {quickActions.map((item) => (
          <View
            key={item.key}
            style={[
              styles.card,
              item.highlight && styles.primaryCard,
              {
                backgroundColor: theme.colors.card,
                borderColor: item.highlight
                  ? theme.colors.primary
                  : theme.colors.border,
                shadowColor: theme.colors.shadow,
              },
            ]}
          >
            <View style={styles.cardTopRow}>
              <View
                style={[
                  styles.iconWrap,
                  { backgroundColor: theme.colors.primarySoft },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={theme.colors.primary}
                />
              </View>

              <View
                style={[
                  styles.miniBadge,
                  { backgroundColor: theme.colors.primarySoft },
                ]}
              >
                <AppText
                  style={[styles.miniBadgeText, { color: theme.colors.primary }]}
                >
                  {item.shortLabel}
                </AppText>
              </View>
            </View>

            <AppText style={styles.cardTitle}>{item.title}</AppText>

            <AppText
              style={[
                styles.cardDesc,
                { color: theme.colors.subtext || theme.colors.text },
              ]}
            >
              {item.description}
            </AppText>

            <AppButton title={item.buttonLabel} onPress={item.onPress} />
          </View>
        ))}

        <View
          style={[
            styles.card,
            styles.helplineCard,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.primary,
              shadowColor: theme.colors.shadow,
            },
          ]}
        >
          <View style={styles.specialCardHeader}>
            <View
              style={[
                styles.iconWrap,
                { backgroundColor: theme.colors.primarySoft },
              ]}
            >
              <Ionicons
                name="call-outline"
                size={20}
                color={theme.colors.primary}
              />
            </View>

            <View style={styles.specialHeaderText}>
              <AppText style={styles.cardTitle}>{t("krishiHelpline")}</AppText>
              <AppText
                style={[
                  styles.smallCaption,
                  { color: theme.colors.subtext || theme.colors.text },
                ]}
              >
                {t("callHelpline")}
              </AppText>
            </View>
          </View>

          <AppText
            style={[
              styles.cardDesc,
              { color: theme.colors.subtext || theme.colors.text },
            ]}
          >
            {t("krishiHelplineDesc")}
          </AppText>

          <AppText
            style={[styles.helplineNumber, { color: theme.colors.primary }]}
          >
            1800-180-1551
          </AppText>

          <AppButton
            title={t("callHelpline")}
            onPress={handleCallKrishiHelpline}
          />
        </View>

        <Pressable
          onPress={handleOpenWhatsApp}
          style={({ pressed }) => [{ opacity: pressed ? 0.92 : 1 }]}
        >
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
                shadowColor: theme.colors.shadow,
              },
            ]}
          >
            <View style={styles.specialCardHeader}>
              <View
                style={[
                  styles.iconWrap,
                  { backgroundColor: theme.colors.primarySoft },
                ]}
              >
                <Ionicons
                  name="logo-whatsapp"
                  size={20}
                  color={theme.colors.primary}
                />
              </View>

              <View style={styles.specialHeaderText}>
                <AppText style={styles.cardTitle}>{t("openWhatsApp")}</AppText>
                <AppText
                  style={[
                    styles.smallCaption,
                    { color: theme.colors.subtext || theme.colors.text },
                  ]}
                >
                  Support
                </AppText>
              </View>
            </View>

            <AppText
              style={[
                styles.cardDesc,
                { color: theme.colors.subtext || theme.colors.text },
              ]}
            >
              {t("whatsAppSupportDesc")}
            </AppText>

            <AppButton
              title={t("openWhatsApp")}
              onPress={handleOpenWhatsApp}
            />
          </View>
        </Pressable>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: spacing.xl,
  },
  heroCard: {
    borderWidth: 1,
    borderRadius: 26,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 3,
    gap: spacing.md,
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  heroBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  heroBadgeText: {
    fontSize: 12,
    fontWeight: "800",
  },
  livePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
  },
  liveText: {
    fontSize: 12,
    fontWeight: "800",
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 34,
  },
  heroSubText: {
    fontSize: 14,
    lineHeight: 22,
  },
  heroStatsRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  statBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 18,
    padding: spacing.md,
    gap: 8,
  },
  statTitle: {
    fontSize: 13,
    fontWeight: "700",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
  },
  sectionHeader: {
    marginBottom: spacing.sm,
    gap: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
  },
  sectionSubtitle: {
    fontSize: 13,
    lineHeight: 20,
  },
  list: {
    gap: spacing.md,
  },
  card: {
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: 22,
    padding: spacing.md,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 2,
  },
  primaryCard: {
    borderWidth: 1.5,
  },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },
  miniBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  miniBadgeText: {
    fontSize: 11,
    fontWeight: "800",
  },
  helplineCard: {
    borderWidth: 1.5,
  },
  specialCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  specialHeaderText: {
    flex: 1,
    gap: 2,
  },
  smallCaption: {
    fontSize: 12,
    lineHeight: 18,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 24,
  },
  cardDesc: {
    fontSize: 14,
    lineHeight: 21,
  },
  helplineNumber: {
    fontSize: 24,
    fontWeight: "800",
    marginTop: 4,
    marginBottom: 4,
  },
});