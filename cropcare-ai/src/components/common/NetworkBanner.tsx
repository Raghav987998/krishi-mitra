import React from "react";
import { StyleSheet, View } from "react-native";
import { radius, spacing } from "../../constants/spacing";
import { useAppTheme } from "../../hooks/useAppTheme";
import { useNetworkStatus } from "../../hooks/useNetworkStatus";
import { getNetworkMessage } from "../../utils/network";
import AppText from "./AppText";

export default function NetworkBanner() {
  const theme = useAppTheme();
  const { quality, isConnected } = useNetworkStatus();

  const backgroundColor = !isConnected
    ? "#FFE8E8"
    : quality === "poor"
    ? "#FFF4DB"
    : theme.colors.primarySoft;

  const borderColor = !isConnected
    ? theme.colors.danger
    : quality === "poor"
    ? theme.colors.warning
    : theme.colors.border;

  return (
    <View style={[styles.container, { backgroundColor, borderColor }]}>
      <AppText style={[styles.text, { color: theme.colors.text }]}>
        {!isConnected ? "No Internet Connection" : getNetworkMessage(quality)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
  },
  text: {
    fontWeight: "700",
    fontSize: 13,
  },
});