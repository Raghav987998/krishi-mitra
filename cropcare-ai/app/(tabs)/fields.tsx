import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { Alert, Pressable, StyleSheet, TextInput, View } from "react-native";

import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { fontSize, radius, shadow, spacing } from "../../src/constants/ui";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { useTranslation } from "../../src/hooks/useTranslation";

type FieldStatus = "Healthy" | "Monitor" | "Critical";

type FieldItem = {
  id: string;
  name: string;
  crop: string;
  area: string;
  village: string;
  status: FieldStatus;
  moisture: string;
  healthScore: number;
};

const SAMPLE_FIELDS: FieldItem[] = [
  {
    id: "1",
    name: "North Field",
    crop: "Wheat",
    area: "2.5 Acres",
    village: "Phagwara",
    status: "Healthy",
    moisture: "68%",
    healthScore: 88,
  },
  {
    id: "2",
    name: "Canal Side Plot",
    crop: "Rice",
    area: "1.8 Acres",
    village: "Kapurthala",
    status: "Monitor",
    moisture: "54%",
    healthScore: 72,
  },
  {
    id: "3",
    name: "Back Farm",
    crop: "Tomato",
    area: "1.2 Acres",
    village: "Jalandhar",
    status: "Critical",
    moisture: "39%",
    healthScore: 46,
  },
];

type FilterKey = "All" | FieldStatus;

export default function FieldsScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();

  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");
  const [fields, setFields] = useState<FieldItem[]>(SAMPLE_FIELDS);

  const filteredFields = useMemo(() => {
    const q = query.trim().toLowerCase();

    return fields.filter((item) => {
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.crop.toLowerCase().includes(q) ||
        item.village.toLowerCase().includes(q);

      const matchesFilter =
        activeFilter === "All" ? true : item.status === activeFilter;

      return matchesQuery && matchesFilter;
    });
  }, [fields, query, activeFilter]);

  const stats = useMemo(() => {
    const total = fields.length;
    const healthy = fields.filter((f) => f.status === "Healthy").length;
    const monitor = fields.filter((f) => f.status === "Monitor").length;
    const critical = fields.filter((f) => f.status === "Critical").length;

    return { total, healthy, monitor, critical };
  }, [fields]);

  const getStatusColor = (status: FieldStatus) => {
    if (status === "Healthy") return theme.colors.success || "#15803D";
    if (status === "Monitor") return theme.colors.warning || "#D97706";
    return theme.colors.danger || "#DC2626";
  };

  const getHealthBarColor = (score: number) => {
    if (score >= 80) return theme.colors.success || "#15803D";
    if (score >= 60) return theme.colors.warning || "#D97706";
    return theme.colors.danger || "#DC2626";
  };

  const getStatusLabel = (status: FieldStatus) => {
    if (status === "Healthy") return t("healthy");
    if (status === "Monitor") return t("monitor");
    return t("critical");
  };

  const handleDeleteField = (id: string, name: string) => {
    Alert.alert(
      "Delete Field",
      `Do you want to remove ${name}?`,
      [
        { text: t("cancel"), style: "cancel" },
        {
          text: t("delete"),
          style: "destructive",
          onPress: () => {
            setFields((prev) => prev.filter((field) => field.id !== id));
          },
        },
      ]
    );
  };

  const renderStatCard = (
    value: number,
    label: string,
    icon: keyof typeof Ionicons.glyphMap
  ) => (
    <View
      style={[
        styles.statCard,
        shadow.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <View
        style={[
          styles.statIconWrap,
          { backgroundColor: `${theme.colors.primary}14` },
        ]}
      >
        <Ionicons name={icon} size={18} color={theme.colors.primary} />
      </View>
      <AppText style={[styles.statValue, { color: theme.colors.text }]}>
        {value}
      </AppText>
      <AppText style={[styles.statLabel, { color: theme.colors.subtext }]}>
        {label}
      </AppText>
    </View>
  );

  const renderFilterChip = (key: FilterKey, label: string) => {
    const isActive = activeFilter === key;

    return (
      <Pressable
        key={key}
        onPress={() => setActiveFilter(key)}
        style={[
          styles.filterChip,
          {
            backgroundColor: isActive
              ? theme.colors.primary
              : theme.colors.card,
            borderColor: isActive
              ? theme.colors.primary
              : theme.colors.border,
          },
        ]}
      >
        <AppText
          style={[
            styles.filterChipText,
            {
              color: isActive ? theme.colors.white : theme.colors.text,
            },
          ]}
        >
          {label}
        </AppText>
      </Pressable>
    );
  };

  return (
    <ScreenWrapper scroll>
      <View
        style={[
          styles.container,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <AppText style={[styles.pageTitle, { color: theme.colors.text }]}>
              {t("myFields")}
            </AppText>
            <AppText
              style={[styles.pageSubtitle, { color: theme.colors.subtext }]}
            >
              {t("fieldsSubtitle")}
            </AppText>
          </View>

          <Pressable
            style={[
              styles.addButton,
              { backgroundColor: theme.colors.primary },
            ]}
            onPress={() => router.push("/fields/add-field" as any)}
          >
            <Ionicons name="add" size={18} color={theme.colors.white || "#fff"} />
            <AppText
              style={[
                styles.addButtonText,
                { color: theme.colors.white || "#fff" },
              ]}
            >
              {t("add")}
            </AppText>
          </Pressable>
        </View>

        <View
          style={[
            styles.searchCard,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Ionicons
            name="search"
            size={18}
            color={theme.colors.subtext}
          />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t("searchFieldCropVillage")}
            placeholderTextColor={theme.colors.subtext}
            style={[styles.searchInput, { color: theme.colors.text }]}
          />
        </View>

        <View style={styles.filterRow}>
          {renderFilterChip("All", "All")}
          {renderFilterChip("Healthy", t("healthy"))}
          {renderFilterChip("Monitor", t("monitor"))}
          {renderFilterChip("Critical", t("critical"))}
        </View>

        <View style={styles.statsGrid}>
          {renderStatCard(stats.total, t("totalFields"), "grid-outline")}
          {renderStatCard(stats.healthy, t("healthy"), "checkmark-circle-outline")}
          {renderStatCard(stats.monitor, t("monitor"), "eye-outline")}
          {renderStatCard(stats.critical, t("critical"), "warning-outline")}
        </View>

        <View style={styles.quickActionsRow}>
          <Pressable
            style={[
              styles.quickActionCard,
              shadow.card,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
              },
            ]}
            onPress={() => router.push("/fields/health-score" as any)}
          >
            <View
              style={[
                styles.quickIconWrap,
                { backgroundColor: `${theme.colors.primary}16` },
              ]}
            >
              <Ionicons
                name="pulse-outline"
                size={18}
                color={theme.colors.primary}
              />
            </View>
            <AppText style={[styles.quickTitle, { color: theme.colors.text }]}>
              {t("healthScore")}
            </AppText>
            <AppText
              style={[styles.quickSubtitle, { color: theme.colors.subtext }]}
            >
              {t("viewOverallCropHealth")}
            </AppText>
          </Pressable>

          <Pressable
            style={[
              styles.quickActionCard,
              shadow.card,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
              },
            ]}
            onPress={() => router.push("/detect/camera" as any)}
          >
            <View
              style={[
                styles.quickIconWrap,
                { backgroundColor: `${theme.colors.primary}16` },
              ]}
            >
              <Ionicons
                name="camera-outline"
                size={18}
                color={theme.colors.primary}
              />
            </View>
            <AppText style={[styles.quickTitle, { color: theme.colors.text }]}>
              {t("detectDisease")}
            </AppText>
            <AppText
              style={[styles.quickSubtitle, { color: theme.colors.subtext }]}
            >
              {t("scanLeavesInstantly")}
            </AppText>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <AppText style={[styles.sectionTitle, { color: theme.colors.text }]}>
            {t("yourFields")}
          </AppText>
          <AppText
            style={[styles.sectionCount, { color: theme.colors.subtext }]}
          >
            {filteredFields.length} {t("found")}
          </AppText>
        </View>

        {filteredFields.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              shadow.card,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Ionicons
              name="leaf-outline"
              size={34}
              color={theme.colors.primary}
            />
            <AppText style={[styles.emptyTitle, { color: theme.colors.text }]}>
              {t("noFieldsFound")}
            </AppText>
            <AppText
              style={[styles.emptySubtitle, { color: theme.colors.subtext }]}
            >
              {t("addFieldOrTryAnotherSearch")}
            </AppText>

            <Pressable
              style={[
                styles.emptyButton,
                { backgroundColor: theme.colors.primary },
              ]}
              onPress={() => router.push("/fields/add-field" as any)}
            >
              <AppText
                style={[
                  styles.emptyButtonText,
                  { color: theme.colors.white || "#fff" },
                ]}
              >
                {t("addNewField")}
              </AppText>
            </Pressable>
          </View>
        ) : (
          <View style={styles.cardsWrap}>
            {filteredFields.map((field) => (
              <Pressable
                key={field.id}
                style={[
                  styles.fieldCard,
                  shadow.card,
                  {
                    backgroundColor: theme.colors.card,
                    borderColor: theme.colors.border,
                  },
                ]}
                onPress={() =>
                  router.push({
                    pathname: "/fields/field-detail" as any,
                    params: { id: field.id, name: field.name },
                  })
                }
              >
                <View style={styles.fieldTopRow}>
                  <View style={{ flex: 1 }}>
                    <AppText style={[styles.fieldName, { color: theme.colors.text }]}>
                      {field.name}
                    </AppText>
                    <AppText
                      style={[styles.fieldMeta, { color: theme.colors.subtext }]}
                    >
                      {field.crop} • {field.area}
                    </AppText>
                  </View>

                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: `${getStatusColor(field.status)}18` },
                    ]}
                  >
                    <View
                      style={[
                        styles.statusDot,
                        { backgroundColor: getStatusColor(field.status) },
                      ]}
                    />
                    <AppText
                      style={[
                        styles.statusText,
                        { color: getStatusColor(field.status) },
                      ]}
                    >
                      {getStatusLabel(field.status)}
                    </AppText>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <View style={styles.infoItem}>
                    <Ionicons
                      name="location-outline"
                      size={16}
                      color={theme.colors.subtext}
                    />
                    <AppText
                      style={[styles.infoText, { color: theme.colors.subtext }]}
                    >
                      {field.village}
                    </AppText>
                  </View>

                  <View style={styles.infoItem}>
                    <Ionicons
                      name="water-outline"
                      size={16}
                      color={theme.colors.subtext}
                    />
                    <AppText
                      style={[styles.infoText, { color: theme.colors.subtext }]}
                    >
                      {t("moisture")} {field.moisture}
                    </AppText>
                  </View>
                </View>

                <View
                  style={[
                    styles.healthCard,
                    {
                      backgroundColor: theme.colors.background,
                      borderColor: theme.colors.border,
                    },
                  ]}
                >
                  <View style={styles.healthHeader}>
                    <AppText
                      style={[styles.healthLabel, { color: theme.colors.subtext }]}
                    >
                      {t("healthScore")}
                    </AppText>
                    <AppText
                      style={[styles.healthValue, { color: theme.colors.text }]}
                    >
                      {field.healthScore}%
                    </AppText>
                  </View>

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
                          width: `${field.healthScore}%`,
                          backgroundColor: getHealthBarColor(field.healthScore),
                        },
                      ]}
                    />
                  </View>
                </View>

                <View style={styles.cardFooter}>
                  <Pressable
                    style={[
                      styles.footerBtn,
                      { backgroundColor: `${theme.colors.primary}12` },
                    ]}
                    onPress={() =>
                      router.push({
                        pathname: "/fields/field-history" as any,
                        params: { id: field.id, name: field.name },
                      })
                    }
                  >
                    <Ionicons
                      name="time-outline"
                      size={16}
                      color={theme.colors.primary}
                    />
                    <AppText
                      style={[
                        styles.footerBtnText,
                        { color: theme.colors.primary },
                      ]}
                    >
                      {t("history")}
                    </AppText>
                  </Pressable>

                  <Pressable
                    style={[
                      styles.footerBtn,
                      { backgroundColor: `${theme.colors.primary}12` },
                    ]}
                    onPress={() =>
                      router.push({
                        pathname: "/advisor/recommendation" as any,
                        params: {
                          fieldId: field.id,
                          fieldName: field.name,
                          crop: field.crop,
                        },
                      })
                    }
                  >
                    <Ionicons
                      name="sparkles-outline"
                      size={16}
                      color={theme.colors.primary}
                    />
                    <AppText
                      style={[
                        styles.footerBtnText,
                        { color: theme.colors.primary },
                      ]}
                    >
                      {t("aiAdvice")}
                    </AppText>
                  </Pressable>
                </View>

                <View style={styles.bottomActionsRow}>
                  <Pressable
                    style={[
                      styles.smallActionBtn,
                      {
                        backgroundColor: theme.colors.primary,
                      },
                    ]}
                    onPress={() =>
                      router.push({
                        pathname: "/fields/add-field" as any,
                        params: { editId: field.id },
                      })
                    }
                  >
                    <Ionicons
                      name="create-outline"
                      size={15}
                      color={theme.colors.white || "#fff"}
                    />
                    <AppText
                      style={[
                        styles.smallActionText,
                        { color: theme.colors.white || "#fff" },
                      ]}
                    >
                      {t("edit")}
                    </AppText>
                  </Pressable>

                  <Pressable
                    style={[
                      styles.smallActionBtn,
                      {
                        backgroundColor: theme.colors.danger,
                      },
                    ]}
                    onPress={() => handleDeleteField(field.id, field.name)}
                  >
                    <Ionicons
                      name="trash-outline"
                      size={15}
                      color={theme.colors.white || "#fff"}
                    />
                    <AppText
                      style={[
                        styles.smallActionText,
                        { color: theme.colors.white || "#fff" },
                      ]}
                    >
                      {t("delete")}
                    </AppText>
                  </Pressable>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.md,
    flex: 1,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.xs,
    gap: spacing.sm,
  },

  pageTitle: {
    fontSize: 28,
    fontWeight: "800",
  },

  pageSubtitle: {
    marginTop: 4,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },

  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.md,
  },

  addButtonText: {
    fontWeight: "700",
    fontSize: fontSize.sm,
  },

  searchCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: radius.lg,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },

  searchInput: {
    flex: 1,
    fontSize: fontSize.md,
    padding: 0,
  },

  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },

  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
  },

  filterChipText: {
    fontSize: 13,
    fontWeight: "700",
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },

  statCard: {
    width: "48.5%",
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
  },

  statIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  statValue: {
    fontSize: 24,
    fontWeight: "800",
  },

  statLabel: {
    marginTop: 4,
    fontSize: fontSize.sm,
  },

  quickActionsRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },

  quickActionCard: {
    flex: 1,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
  },

  quickIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  quickTitle: {
    fontSize: fontSize.md,
    fontWeight: "700",
  },

  quickSubtitle: {
    marginTop: 4,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 2,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
  },

  sectionCount: {
    fontSize: fontSize.sm,
    fontWeight: "600",
  },

  cardsWrap: {
    gap: spacing.md,
  },

  fieldCard: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.md,
  },

  fieldTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  fieldName: {
    fontSize: 20,
    fontWeight: "800",
  },

  fieldMeta: {
    marginTop: 4,
    fontSize: fontSize.sm,
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    flexWrap: "wrap",
    marginTop: 14,
  },

  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  infoText: {
    fontSize: fontSize.sm,
  },

  healthCard: {
    marginTop: 16,
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
  },

  healthHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  healthLabel: {
    fontSize: fontSize.sm,
    fontWeight: "600",
  },

  healthValue: {
    fontSize: fontSize.sm,
    fontWeight: "800",
  },

  progressTrack: {
    width: "100%",
    height: 10,
    borderRadius: 999,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 999,
  },

  cardFooter: {
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
  },

  footerBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    borderRadius: radius.md,
  },

  footerBtnText: {
    fontSize: fontSize.sm,
    fontWeight: "700",
  },

  bottomActionsRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },

  smallActionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 11,
    borderRadius: radius.md,
  },

  smallActionText: {
    fontSize: fontSize.sm,
    fontWeight: "700",
  },

  emptyCard: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.xl,
    alignItems: "center",
    marginTop: spacing.sm,
  },

  emptyTitle: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: "800",
  },

  emptySubtitle: {
    marginTop: 6,
    textAlign: "center",
    fontSize: fontSize.sm,
    lineHeight: 20,
  },

  emptyButton: {
    marginTop: spacing.md,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radius.md,
  },

  emptyButtonText: {
    fontWeight: "700",
  },
});