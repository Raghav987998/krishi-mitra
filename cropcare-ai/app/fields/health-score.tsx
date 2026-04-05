import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import AppCard from "../../src/components/common/AppCard";
import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { useTranslation } from "../../src/hooks/useTranslation";

export default function HealthScoreScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ id?: string; name?: string }>();

  const fieldName = params.name || "North Plot";
  const score = 82;

  const getStatus = () => {
    if (score >= 80) {
      return {
        label: t("healthyStatus"),
        color: theme.colors.success,
      };
    }
    if (score >= 50) {
      return {
        label: t("moderate"),
        color: theme.colors.warning,
      };
    }
    return {
      label: t("criticalStatus"),
      color: theme.colors.danger,
    };
  };

  const status = getStatus();

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <AppHeader title={t("healthScore")} showBack />

      <View style={styles.container}>
        <AppCard style={styles.heroCard}>
          <View
            style={[
              styles.badge,
              { backgroundColor: theme.colors.primarySoft },
            ]}
          >
            <AppText style={[styles.badgeText, { color: theme.colors.primary }]}>
              {t("fieldHealthScore")}
            </AppText>
          </View>

          <AppText style={styles.fieldName}>{fieldName}</AppText>
          <AppText style={[styles.heroSubText, { color: theme.colors.subtext }]}>
            {t("viewOverallCropHealth")}
          </AppText>
        </AppCard>

        <AppCard
          style={[
            styles.mainCard,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <AppText style={styles.title}>{t("fieldHealthScore")}</AppText>

          <View style={styles.scoreContainer}>
            <AppText style={[styles.score, { color: status.color }]}>
              {score}
            </AppText>
            <AppText style={[styles.outOf, { color: theme.colors.subtext }]}>
              / 100
            </AppText>
          </View>

          <AppText style={[styles.status, { color: status.color }]}>
            {status.label}
          </AppText>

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
            Based on crop condition, soil moisture, disease risk, and weather
            impact.
          </AppText>
        </AppCard>

        <AppCard
          style={[
            styles.detailCard,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Ionicons
              name="stats-chart-outline"
              size={18}
              color={theme.colors.primary}
            />
            <AppText style={styles.sectionTitle}>Key Factors</AppText>
          </View>

          <FactorRow label={t("soilMoisture")} value="Good" />
          <FactorRow label={t("diseaseRisk")} value="Low" />
          <FactorRow label={t("weatherImpact")} value="Stable" />
          <FactorRow label={t("cropGrowth")} value="Strong" />
        </AppCard>

        <AppCard
          style={[
            styles.detailCard,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Ionicons
              name="bulb-outline"
              size={18}
              color={theme.colors.primary}
            />
            <AppText style={styles.sectionTitle}>{t("recommendation")}</AppText>
          </View>

          <AppText style={[styles.advice, { color: theme.colors.subtext }]}>
            Maintain the current irrigation schedule, continue field monitoring,
            and inspect leaves regularly. No major disease risk is detected at
            the moment.
          </AppText>
        </AppCard>
      </View>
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

  container: {
    gap: spacing.md,
  },

  heroCard: {
    gap: spacing.sm,
  },

  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "800",
  },

  fieldName: {
    fontSize: 24,
    fontWeight: "800",
  },

  heroSubText: {
    fontSize: 14,
    lineHeight: 21,
  },

  mainCard: {
    alignItems: "center",
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: 18,
    padding: spacing.md,
  },

  title: {
    fontSize: 18,
    fontWeight: "800",
  },

  scoreContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
  },

  score: {
    fontSize: 52,
    fontWeight: "900",
    lineHeight: 56,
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

  detailCard: {
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: 18,
    padding: spacing.md,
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
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: 4,
  },

  label: {
    fontSize: 14,
    opacity: 0.75,
    flex: 1,
  },

  value: {
    fontSize: 14,
    fontWeight: "700",
    flex: 1,
    textAlign: "right",
  },

  advice: {
    fontSize: 14,
    lineHeight: 22,
  },
});