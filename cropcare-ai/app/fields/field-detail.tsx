import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import AppButton from "../../src/components/common/AppButton";
import AppCard from "../../src/components/common/AppCard";
import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { useTranslation } from "../../src/hooks/useTranslation";

export default function FieldDetailScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ id?: string; name?: string }>();

  const fieldName = params.name || "North Plot";

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <AppHeader title={t("fieldDetails")} showBack />

      <View style={styles.container}>
        <AppCard style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View
              style={[
                styles.badge,
                { backgroundColor: theme.colors.primarySoft },
              ]}
            >
              <AppText style={[styles.badgeText, { color: theme.colors.primary }]}>
                Active Field
              </AppText>
            </View>
          </View>

          <AppText style={styles.fieldName}>{fieldName}</AppText>

          <AppText
            style={[styles.fieldSubtitle, { color: theme.colors.subtext }]}
          >
            Detailed overview of field condition, crop health, monitoring
            status, and recent activity.
          </AppText>

          <View style={styles.statsRow}>
            <View
              style={[
                styles.statBox,
                {
                  backgroundColor: theme.colors.background,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <AppText
                style={[styles.statLabel, { color: theme.colors.subtext }]}
              >
                {t("crop")}
              </AppText>
              <AppText style={styles.statValue}>Wheat</AppText>
            </View>

            <View
              style={[
                styles.statBox,
                {
                  backgroundColor: theme.colors.background,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <AppText
                style={[styles.statLabel, { color: theme.colors.subtext }]}
              >
                {t("healthScore")}
              </AppText>
              <AppText style={styles.statValue}>88%</AppText>
            </View>
          </View>
        </AppCard>

        <AppCard style={styles.sectionCard}>
          <AppText style={styles.sectionTitle}>Field Information</AppText>

          <View style={styles.infoList}>
            <InfoRow label={t("fieldName")} value={fieldName} />
            <InfoRow label={t("crop")} value="Wheat" />
            <InfoRow label={t("soil")} value="Loamy" />
            <InfoRow label={t("irrigation")} value="Drip" />
            <InfoRow label={t("area")} value="2.5 Acres" />
            <InfoRow label={t("location")} value="Village Farm Zone" />
          </View>
        </AppCard>

        <AppCard style={styles.sectionCard}>
          <AppText style={styles.sectionTitle}>Monitoring Summary</AppText>

          <View style={styles.monitorGrid}>
            <View
              style={[
                styles.monitorCard,
                {
                  backgroundColor: theme.colors.background,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <Ionicons
                name="water-outline"
                size={20}
                color={theme.colors.primary}
              />
              <AppText style={styles.monitorTitle}>{t("soilMoisture")}</AppText>
              <AppText
                style={[styles.monitorValue, { color: theme.colors.subtext }]}
              >
                Moderate
              </AppText>
            </View>

            <View
              style={[
                styles.monitorCard,
                {
                  backgroundColor: theme.colors.background,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <Ionicons
                name="warning-outline"
                size={20}
                color={theme.colors.primary}
              />
              <AppText style={styles.monitorTitle}>{t("diseaseRisk")}</AppText>
              <AppText
                style={[styles.monitorValue, { color: theme.colors.subtext }]}
              >
                Low
              </AppText>
            </View>

            <View
              style={[
                styles.monitorCard,
                {
                  backgroundColor: theme.colors.background,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <Ionicons
                name="cloud-outline"
                size={20}
                color={theme.colors.primary}
              />
              <AppText style={styles.monitorTitle}>{t("weatherImpact")}</AppText>
              <AppText
                style={[styles.monitorValue, { color: theme.colors.subtext }]}
              >
                Normal
              </AppText>
            </View>

            <View
              style={[
                styles.monitorCard,
                {
                  backgroundColor: theme.colors.background,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <Ionicons
                name="leaf-outline"
                size={20}
                color={theme.colors.primary}
              />
              <AppText style={styles.monitorTitle}>{t("cropGrowth")}</AppText>
              <AppText
                style={[styles.monitorValue, { color: theme.colors.subtext }]}
              >
                Stable
              </AppText>
            </View>
          </View>
        </AppCard>

        <AppCard style={styles.sectionCard}>
          <AppText style={styles.sectionTitle}>Recent Inspection</AppText>

          <View style={styles.infoList}>
            <InfoRow label="Last Inspection" value="Today" />
            <InfoRow label="Moisture Level" value="Moderate" />
            <InfoRow label="Pest Signs" value="No major issue" />
            <InfoRow label="Leaf Condition" value="Healthy" />
          </View>
        </AppCard>

        <View style={styles.actionGroup}>
          <AppButton
            title={t("viewHistory")}
            onPress={() =>
              router.push({
                pathname: "/fields/field-history",
                params: { id: params.id, name: fieldName },
              })
            }
          />

          <AppButton
            title={t("healthScoreBtn")}
            onPress={() =>
              router.push({
                pathname: "/fields/health-score",
                params: { id: params.id, name: fieldName },
              })
            }
          />

          <AppButton
            title={t("aiAdvice")}
            variant="secondary"
            onPress={() =>
              router.push({
                pathname: "/advisor/recommendation",
                params: {
                  fieldId: params.id,
                  fieldName,
                  crop: "Wheat",
                },
              })
            }
          />
        </View>
      </View>
    </ScreenWrapper>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <AppText style={styles.infoLabel}>{label}</AppText>
      <AppText style={styles.infoValue}>{value}</AppText>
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

  heroTop: {
    flexDirection: "row",
    justifyContent: "flex-start",
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    alignSelf: "flex-start",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },

  fieldName: {
    fontSize: 26,
    fontWeight: "800",
  },

  fieldSubtitle: {
    fontSize: 14,
    lineHeight: 21,
  },

  statsRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },

  statBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    padding: spacing.md,
  },

  statLabel: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 6,
  },

  statValue: {
    fontSize: 18,
    fontWeight: "800",
  },

  sectionCard: {
    gap: spacing.sm,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
  },

  infoList: {
    gap: spacing.sm,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
    gap: spacing.md,
  },

  infoLabel: {
    fontSize: 14,
    opacity: 0.75,
    flex: 1,
  },

  infoValue: {
    fontSize: 14,
    fontWeight: "700",
    flex: 1,
    textAlign: "right",
  },

  monitorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },

  monitorCard: {
    width: "48.5%",
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.md,
    gap: 8,
  },

  monitorTitle: {
    fontSize: 14,
    fontWeight: "700",
  },

  monitorValue: {
    fontSize: 13,
    lineHeight: 18,
  },

  actionGroup: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
});