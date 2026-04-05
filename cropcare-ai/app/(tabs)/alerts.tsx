import { Ionicons } from "@expo/vector-icons";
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

export default function AlertsTabScreen() {
  const { t } = useTranslation();
  const theme = useAppTheme();

  const handleOpenWarning = () => {
    router.push("/weather/warning-detail");
  };

  const handleCallHelpline = () => {
    Linking.openURL("tel:18001801551");
  };

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <AppHeader title={t("alerts")} />

      <View style={styles.container}>
        <AppCard style={styles.heroCard}>
          <View
            style={[
              styles.heroIconWrap,
              { backgroundColor: "rgba(34,197,94,0.12)" },
            ]}
          >
            <Ionicons
              name="warning-outline"
              size={22}
              color={theme.colors.primary}
            />
          </View>

          <AppText style={styles.heroTitle}>
            {t("weatherAlerts")}
          </AppText>

          <AppText
            style={[
              styles.heroSubtitle,
              { color: theme.colors.subtext || theme.colors.text },
            ]}
          >
            {t("weatherAlertsDesc")}
          </AppText>

          <View style={styles.badge}>
            <AppText style={styles.badgeText}>High Risk Advisory</AppText>
          </View>

          <AppButton title="View Full Alert" onPress={handleOpenWarning} />
        </AppCard>

        <AppCard style={styles.infoCard}>
          <View style={styles.row}>
            <Ionicons
              name="cloud-outline"
              size={18}
              color={theme.colors.primary}
            />
            <AppText style={styles.cardTitle}>Current Status</AppText>
          </View>

          <View style={styles.pointsWrap}>
            <View style={styles.pointRow}>
              <View style={styles.yellowDot} />
              <AppText style={styles.pointText}>
                High humidity expected in the next 24 hours.
              </AppText>
            </View>

            <View style={styles.pointRow}>
              <View style={styles.yellowDot} />
              <AppText style={styles.pointText}>
                Rust risk is elevated for wheat crop.
              </AppText>
            </View>

            <View style={styles.pointRow}>
              <View style={styles.yellowDot} />
              <AppText style={styles.pointText}>
                Avoid unnecessary late evening irrigation.
              </AppText>
            </View>
          </View>
        </AppCard>

        <Pressable onPress={handleOpenWarning}>
          <AppCard style={styles.actionCard}>
            <View style={styles.actionTop}>
              <View
                style={[
                  styles.smallIconWrap,
                  { backgroundColor: "rgba(34,197,94,0.12)" },
                ]}
              >
                <Ionicons
                  name="arrow-forward-outline"
                  size={18}
                  color={theme.colors.primary}
                />
              </View>

              <View style={styles.actionTextWrap}>
                <AppText style={styles.cardTitle}>Recommended Action</AppText>
                <AppText
                  style={[
                    styles.actionDesc,
                    { color: theme.colors.subtext || theme.colors.text },
                  ]}
                >
                  Open the detailed advisory to view crop-safe next steps.
                </AppText>
              </View>
            </View>
          </AppCard>
        </Pressable>

        <AppCard style={styles.helplineCard}>
          <View style={styles.row}>
            <Ionicons
              name="call-outline"
              size={18}
              color={theme.colors.primary}
            />
            <AppText style={styles.cardTitle}>Krishi Portal Helpline</AppText>
          </View>

          <AppText
            style={[
              styles.helplineDesc,
              { color: theme.colors.subtext || theme.colors.text },
            ]}
          >
            Connect directly with Kisan Call Center for crop, disease, farming,
            seed, weather and expert advice.
          </AppText>

          <Pressable onPress={handleCallHelpline} style={styles.callButton}>
            <Ionicons name="call" size={18} color="#081c15" />
            <AppText style={styles.callButtonText}>1800-180-1551</AppText>
          </Pressable>
        </AppCard>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: 28,
  },
  container: {
    gap: spacing.lg,
  },
  heroCard: {
    padding: spacing.lg,
    borderRadius: 20,
    gap: spacing.md,
  },
  heroIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: "800",
  },
  heroSubtitle: {
    fontSize: 14,
    lineHeight: 22,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(234,179,8,0.16)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  badgeText: {
    color: "#facc15",
    fontSize: 12,
    fontWeight: "800",
  },
  infoCard: {
    padding: spacing.lg,
    borderRadius: 20,
    gap: spacing.md,
  },
  actionCard: {
    padding: spacing.lg,
    borderRadius: 20,
  },
  helplineCard: {
    padding: spacing.lg,
    borderRadius: 20,
    gap: spacing.md,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
  },
  pointsWrap: {
    gap: spacing.md,
  },
  pointRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  yellowDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: "#facc15",
    marginTop: 7,
  },
  pointText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 24,
    fontWeight: "500",
  },
  actionTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  smallIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  actionTextWrap: {
    flex: 1,
    gap: 6,
  },
  actionDesc: {
    fontSize: 14,
    lineHeight: 22,
  },
  helplineDesc: {
    fontSize: 14,
    lineHeight: 22,
  },
  callButton: {
    marginTop: 4,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#5ecb71",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
  },
  callButtonText: {
    color: "#081c15",
    fontSize: 18,
    fontWeight: "800",
  },
});