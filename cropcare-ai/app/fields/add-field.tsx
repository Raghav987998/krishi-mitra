import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";

import AppButton from "../../src/components/common/AppButton";
import AppHeader from "../../src/components/common/AppHeader";
import AppInput from "../../src/components/common/AppInput";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";

import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { useTranslation } from "../../src/hooks/useTranslation";

export default function AddFieldScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();

  const [fieldName, setFieldName] = useState("");
  const [location, setLocation] = useState("");
  const [crop, setCrop] = useState("");
  const [area, setArea] = useState("");

  // validation
  const isDisabled = useMemo(() => {
    return (
      fieldName.trim().length === 0 ||
      location.trim().length === 0 ||
      crop.trim().length === 0 ||
      area.trim().length === 0
    );
  }, [fieldName, location, crop, area]);

  const handleSave = () => {
    const payload = {
      fieldName,
      location,
      crop,
      area,
    };

    console.log("FIELD DATA 👉", payload);

    // 👉 later supabase / firebase
    router.back();
  };

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <AppHeader title={t("addFieldTitle")} showBack />

      {/* HERO */}
      <View
        style={[
          styles.heroCard,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <AppText style={styles.title}>{t("addFieldTitle")}</AppText>
        <AppText
          style={[styles.subtitle, { color: theme.colors.subtext }]}
        >
          {t("addFieldSubtitle")}
        </AppText>
      </View>

      {/* FORM */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        {/* FIELD NAME */}
        <View style={styles.group}>
          <AppText style={styles.label}>{t("fieldName")}</AppText>
          <AppInput
            placeholder={t("enterFieldName")}
            value={fieldName}
            onChangeText={setFieldName}
          />
        </View>

        {/* LOCATION */}
        <View style={styles.group}>
          <AppText style={styles.label}>{t("location")}</AppText>
          <AppInput
            placeholder={t("enterVillage")}
            value={location}
            onChangeText={setLocation}
          />
        </View>

        {/* CROP */}
        <View style={styles.group}>
          <AppText style={styles.label}>{t("crop")}</AppText>
          <AppInput
            placeholder={t("enterCropName")}
            value={crop}
            onChangeText={setCrop}
          />
        </View>

        {/* AREA */}
        <View style={styles.group}>
          <AppText style={styles.label}>{t("area")}</AppText>
          <AppInput
            placeholder="e.g. 2.5"
            value={area}
            onChangeText={setArea}
            keyboardType="numeric"
          />
        </View>

        {/* SAVE BUTTON */}
        <AppButton
          title={t("saveField")}
          onPress={handleSave}
          disabled={isDisabled}
          style={{ marginTop: spacing.md }}
        />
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
    gap: spacing.xs,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },

  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: spacing.md,
    gap: spacing.sm,
  },

  group: {
    gap: spacing.xs,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
  },
});