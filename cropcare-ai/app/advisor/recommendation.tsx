import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";

export default function RecommendationScreen() {
  const theme = useAppTheme();

  const params = useLocalSearchParams<{
    question?: string;
    title?: string;
    summary?: string;
    recommendation?: string;
    confidence?: string;
    category?: string;
    crop?: string;
    fieldName?: string;
  }>();

  const question = params.question || "No question provided.";
  const title = params.title || "AI Recommendation";
  const summary =
    params.summary ||
    "The AI needs more crop and field details to provide a more precise assessment.";
  const recommendation =
    params.recommendation ||
    "Share crop name, visible symptoms, irrigation condition, and field image for better advice.";
  const confidence = params.confidence || "N/A";
  const category = params.category || "General";
  const crop = params.crop || "Not specified";
  const fieldName = params.fieldName || "Not linked";

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <AppHeader title="Recommendation" showBack />

      <View
        style={[
          styles.heroCard,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View
          style={[
            styles.heroBadge,
            { backgroundColor: theme.colors.primarySoft },
          ]}
        >
          <AppText style={[styles.heroBadgeText, { color: theme.colors.primary }]}>
            AI Advisory
          </AppText>
        </View>

        <AppText style={styles.titleText}>{title}</AppText>

        <AppText style={[styles.bodyText, { color: theme.colors.subtext }]}>
          Smart analysis based on the crop issue you described.
        </AppText>

        <View style={styles.metaRow}>
          <View
            style={[
              styles.badge,
              { backgroundColor: theme.colors.primarySoft },
            ]}
          >
            <AppText style={[styles.badgeText, { color: theme.colors.primary }]}>
              {category}
            </AppText>
          </View>

          <View
            style={[
              styles.badge,
              { backgroundColor: theme.colors.cardSoft },
            ]}
          >
            <AppText style={[styles.badgeText, { color: theme.colors.text }]}>
              Confidence: {confidence}
            </AppText>
          </View>
        </View>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <AppText style={styles.sectionTitle}>Your Question</AppText>
        <AppText style={[styles.bodyText, { color: theme.colors.subtext }]}>
          {question}
        </AppText>
      </View>

      <View
        style={[
          styles.infoGrid,
        ]}
      >
        <View
          style={[
            styles.infoBox,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Ionicons
            name="leaf-outline"
            size={18}
            color={theme.colors.primary}
          />
          <AppText style={styles.infoLabel}>Crop</AppText>
          <AppText style={[styles.infoValue, { color: theme.colors.subtext }]}>
            {crop}
          </AppText>
        </View>

        <View
          style={[
            styles.infoBox,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Ionicons
            name="location-outline"
            size={18}
            color={theme.colors.primary}
          />
          <AppText style={styles.infoLabel}>Field</AppText>
          <AppText style={[styles.infoValue, { color: theme.colors.subtext }]}>
            {fieldName}
          </AppText>
        </View>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.sectionHeader}>
          <Ionicons
            name="search-outline"
            size={18}
            color={theme.colors.primary}
          />
          <AppText style={styles.sectionTitle}>Assessment</AppText>
        </View>

        <AppText style={[styles.bodyText, { color: theme.colors.subtext }]}>
          {summary}
        </AppText>
      </View>

      <View
        style={[
          styles.card,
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
          <AppText style={styles.sectionTitle}>Recommended Action</AppText>
        </View>

        <AppText style={styles.bodyText}>{recommendation}</AppText>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.sectionHeader}>
          <Ionicons
            name="checkmark-circle-outline"
            size={18}
            color={theme.colors.primary}
          />
          <AppText style={styles.sectionTitle}>Next Step</AppText>
        </View>

        <AppText style={[styles.bodyText, { color: theme.colors.subtext }]}>
          Inspect the affected crop area carefully, confirm symptoms visually,
          and compare them with recent irrigation, weather, and pest activity.
          If possible, capture a crop image for more accurate AI support.
        </AppText>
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
    borderRadius: 20,
    padding: spacing.md,
    marginBottom: spacing.md,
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

  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },

  titleText: {
    fontSize: 22,
    fontWeight: "800",
    lineHeight: 28,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
  },

  bodyText: {
    fontSize: 15,
    lineHeight: 24,
  },

  metaRow: {
    flexDirection: "row",
    gap: spacing.sm,
    flexWrap: "wrap",
    marginTop: spacing.xs,
  },

  badge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "800",
  },

  infoGrid: {
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },

  infoBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 18,
    padding: spacing.md,
    gap: 6,
  },

  infoLabel: {
    fontSize: 14,
    fontWeight: "700",
  },

  infoValue: {
    fontSize: 13,
    lineHeight: 18,
  },
});