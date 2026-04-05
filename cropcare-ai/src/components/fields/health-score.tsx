import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";

import { spacing } from "../../constants/spacing";
import { useAppTheme } from "../../hooks/useAppTheme";
import { useTranslation } from "../../hooks/useTranslation";
import AppCard from "../common/AppCard";
import AppHeader from "../common/AppHeader";
import AppText from "../common/AppText";
import ScreenWrapper from "../common/ScreenWrapper";

export default function HealthScoreScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();

  const score = 82;

  const getStatus = () => {
    if (score >= 80) return { label: t("healthyStatus"), color: theme.colors.success };
    if (score >= 50) return { label: t("moderate"), color: theme.colors.warning };
    return { label: t("criticalStatus"), color: theme.colors.danger };
  };

  const status = getStatus();

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <AppHeader title={t("healthScore")} showBack />

      {/* HERO */}
      <AppCard
        style={[
          styles.heroCard,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.center}>
          <Ionicons name="leaf-outline" size={28} color={theme.colors.primary} />

          <AppText style={styles.title}>{t("fieldHealthScore")}</AppText>

          <View style={styles.scoreRow}>
            <AppText style={[styles.score, { color: status.color }]}>
              {score}
            </AppText>
            <AppText style={[styles.outOf, { color: theme.colors.subtext }]}>
              /100
            </AppText>
          </View>

          <AppText style={[styles.status, { color: status.color }]}>
            {status.label}
          </AppText>

          {/* PROGRESS BAR */}
          <View
            style={[
              styles.progressTrack,
              { backgroundColor: theme.colors.border },
            ]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  width: `${score}%`,
                  backgroundColor: status.color,
                },
              ]}
            />
          </View>

          <AppText style={[styles.desc, { color: theme.colors.subtext }]}>
            {t("viewOverallCropHealth")}
          </AppText>
        </View>
      </AppCard>

      {/* FACTORS */}
      <AppCard
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.sectionHeader}>
          <Ionicons name="stats-chart-outline" size={18} color={theme.colors.primary} />
          <AppText style={styles.sectionTitle}>{t("healthScore")}</AppText>
        </View>

        <FactorRow label={t("soilMoisture")} value="Good" />
        <FactorRow label={t("diseaseRisk")} value="Low" />
        <FactorRow label={t("weatherImpact")} value="Stable" />
        <FactorRow label={t("cropGrowth")} value="Strong" />
      </AppCard>

      {/* RECOMMENDATION */}
      <AppCard
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.sectionHeader}>
          <Ionicons name="bulb-outline" size={18} color={theme.colors.primary} />
          <AppText style={styles.sectionTitle}>{t("recommendation")}</AppText>
        </View>

        <AppText style={[styles.desc, { color: theme.colors.subtext }]}>
          Maintain irrigation schedule, monitor crop regularly, and inspect leaves
          for early disease detection.
        </AppText>
      </AppCard>
    </ScreenWrapper>
  );
}

function FactorRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <AppText style={styles.label}>{label}</AppText>
      <AppText style={styles.value}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: spacing.xl,
  },

  heroCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: spacing.md,
  },

  center: {
    alignItems: "center",
    gap: spacing.sm,
  },

  title: {
    fontSize: 18,
    fontWeight: "800",
  },

  scoreRow: {
    flexDirection: "row",
    alignItems: "flex-end",
  },

  score: {
    fontSize: 52,
    fontWeight: "900",
  },

  outOf: {
    fontSize: 18,
    marginBottom: 6,
    marginLeft: 4,
  },

  status: {
    fontSize: 16,
    fontWeight: "800",
  },

  progressTrack: {
    width: "100%",
    height: 12,
    borderRadius: 999,
    overflow: "hidden",
    marginTop: spacing.xs,
  },

  progressFill: {
    height: "100%",
    borderRadius: 999,
  },

  desc: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
  },

  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: spacing.md,
    marginTop: spacing.md,
    gap: spacing.sm,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },

  label: {
    fontSize: 14,
    opacity: 0.7,
  },

  value: {
    fontSize: 14,
    fontWeight: "700",
  },
});