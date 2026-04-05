import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { spacing } from "../../constants/spacing";
import { useAppTheme } from "../../hooks/useAppTheme";
import AppText from "./AppText";

type Props = {
  title: string;
  showBack?: boolean;
};

export default function AppHeader({ title, showBack = false }: Props) {
  const theme = useAppTheme();

  return (
    <View style={styles.container}>
      {showBack ? (
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <AppText style={[styles.backText, { color: theme.colors.text }]}>
            Back
          </AppText>
        </Pressable>
      ) : (
        <View style={styles.sideSpace} />
      )}

      <AppText style={[styles.title, { color: theme.colors.text }]}>
        {title}
      </AppText>

      <View style={styles.sideSpace} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  backButton: {
    minWidth: 48,
    height: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  backText: {
    fontSize: 14,
    fontWeight: "700",
  },
  title: {
    flex: 1,
    textAlign: "center",
    fontSize: 22,
    fontWeight: "800",
  },
  sideSpace: {
    width: 48,
  },
});