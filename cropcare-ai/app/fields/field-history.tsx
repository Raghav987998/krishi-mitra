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

type HistoryItem = {
  season: string;
  crop: string;
  issue: string;
  status: "Treated" | "Recovered" | "Monitor";
  date: string;
  note: string;
};

export default function FieldHistoryScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ id?: string; name?: string }>();

  const fieldName = params.name || "North Plot";

  const historyData: HistoryItem[] = [
    {
      season: "Season 1",
      crop: "Wheat",
      issue: "Leaf Rust",
      status: "Treated",
      date: "Jan 2025",
      note: "Fungicide spray applied and field monitoring started.",
    },
    {
      season: "Season 2",
      crop: "Wheat",
      issue: "Powdery Mildew",
      status: "Recovered",
      date: "Mar 2025",
      note: "Symptoms reduced after treatment and irrigation control.",
    },
    {
      season: "Season 3",
      crop: "Wheat",
      issue: "Moisture Imbalance",
      status: "Monitor",
      date: "Jun 2025",
      note: "Field needs regular moisture checks for the next 7 days.",
    },
  ];

  const getStatusColor = (status: HistoryItem["status"]) => {
    if (status === "Recovered") return theme.colors.success;
    if (status === "Treated") return theme.colors.primary;
    return theme.colors.warning;
  };

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <AppHeader title={t("fieldHistory")} showBack />

      <View style={styles.container}>
        <AppCard style={styles.heroCard}>
          <View
            style={[
              styles.badge,
              { backgroundColor: theme.colors.primarySoft },
            ]}
          >
            <AppText style={[styles.badgeText, { color: theme.colors.primary }]}>
              {t("history")}
            </AppText>
          </View>

          <AppText style={styles.title}>{fieldName}</AppText>

          <AppText
            style={[styles.subtitle, { color: theme.colors.subtext }]}
          >
            Complete activity timeline, disease records, treatment history, and
            recovery updates for this field.
          </AppText>
        </AppCard>

        {historyData.length === 0 ? (
          <AppCard style={styles.emptyCard}>
            <Ionicons
              name="time-outline"
              size={34}
              color={theme.colors.primary}
            />
            <AppText style={styles.emptyTitle}>{t("noData")}</AppText>
            <AppText
              style={[styles.emptySubtitle, { color: theme.colors.subtext }]}
            >
              No field history available yet.
            </AppText>
          </AppCard>
        ) : (
          <View style={styles.timelineWrap}>
            {historyData.map((item, index) => (
              <View key={index} style={styles.timelineItem}>
                <View style={styles.timelineLeft}>
                  <View
                    style={[
                      styles.timelineDot,
                      { backgroundColor: getStatusColor(item.status) },
                    ]}
                  />
                  {index !== historyData.length - 1 ? (
                    <View
                      style={[
                        styles.timelineLine,
                        { backgroundColor: theme.colors.border },
                      ]}
                    />
                  ) : null}
                </View>

                <AppCard
                  style={[
                    styles.card,
                    {
                      backgroundColor: theme.colors.card,
                      borderColor: theme.colors.border,
                    },
                  ]}
                >
                  <View style={styles.topRow}>
                    <View style={{ flex: 1 }}>
                      <AppText style={styles.season}>{item.season}</AppText>
                      <AppText
                        style={[styles.date, { color: theme.colors.subtext }]}
                      >
                        {item.date}
                      </AppText>
                    </View>

                    <View
                      style={[
                        styles.statusBadge,
                        {
                          backgroundColor: `${getStatusColor(item.status)}18`,
                        },
                      ]}
                    >
                      <AppText
                        style={[
                          styles.status,
                          { color: getStatusColor(item.status) },
                        ]}
                      >
                        {item.status}
                      </AppText>
                    </View>
                  </View>

                  <View style={styles.infoRow}>
                    <AppText
                      style={[styles.label, { color: theme.colors.subtext }]}
                    >
                      {t("crop")}
                    </AppText>
                    <AppText style={styles.value}>{item.crop}</AppText>
                  </View>

                  <View style={styles.infoRow}>
                    <AppText
                      style={[styles.label, { color: theme.colors.subtext }]}
                    >
                      {t("issue")}
                    </AppText>
                    <AppText style={styles.value}>{item.issue}</AppText>
                  </View>

                  <View style={styles.infoRow}>
                    <AppText
                      style={[styles.label, { color: theme.colors.subtext }]}
                    >
                      {t("status")}
                    </AppText>
                    <AppText
                      style={[
                        styles.value,
                        { color: getStatusColor(item.status) },
                      ]}
                    >
                      {item.status}
                    </AppText>
                  </View>

                  <View
                    style={[
                      styles.noteBox,
                      {
                        backgroundColor: theme.colors.background,
                        borderColor: theme.colors.border,
                      },
                    ]}
                  >
                    <AppText
                      style={[styles.noteText, { color: theme.colors.subtext }]}
                    >
                      {item.note}
                    </AppText>
                  </View>
                </AppCard>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScreenWrapper>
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

  title: {
    fontSize: 24,
    fontWeight: "800",
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
  },

  timelineWrap: {
    gap: spacing.md,
  },

  timelineItem: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: spacing.sm,
  },

  timelineLeft: {
    width: 22,
    alignItems: "center",
  },

  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 999,
    marginTop: 18,
  },

  timelineLine: {
    flex: 1,
    width: 2,
    marginTop: 4,
    borderRadius: 999,
  },

  card: {
    flex: 1,
    gap: spacing.sm,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.sm,
  },

  season: {
    fontSize: 16,
    fontWeight: "800",
  },

  date: {
    fontSize: 12,
    marginTop: 2,
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    alignSelf: "flex-start",
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
  },

  label: {
    fontSize: 14,
    flex: 1,
  },

  value: {
    fontSize: 14,
    fontWeight: "700",
    flex: 1,
    textAlign: "right",
  },

  status: {
    fontSize: 12,
    fontWeight: "800",
  },

  noteBox: {
    marginTop: spacing.xs,
    borderWidth: 1,
    borderRadius: 12,
    padding: spacing.sm,
  },

  noteText: {
    fontSize: 13,
    lineHeight: 20,
  },

  emptyCard: {
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.xl,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "800",
  },

  emptySubtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
  },
});