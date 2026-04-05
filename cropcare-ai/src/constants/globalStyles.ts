import { StyleSheet } from "react-native";
import { colors, fontSize, radius, shadow, spacing } from "./ui";

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },

  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    ...shadow.card,
  },

  title: {
    fontSize: fontSize.xl,
    fontWeight: "700",
    color: colors.text,
  },

  subtitle: {
    fontSize: fontSize.sm,
    color: colors.subtext,
    lineHeight: 22,
  },

  input: {
    minHeight: 54,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    fontSize: fontSize.md,
    color: colors.text,
  },

  textArea: {
    minHeight: 130,
    textAlignVertical: "top",
    paddingTop: spacing.md,
  },

  primaryButton: {
    backgroundColor: colors.primary,
    minHeight: 54,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },

  primaryButtonText: {
    color: colors.white,
    fontSize: fontSize.md,
    fontWeight: "700",
  },

  secondaryButton: {
    backgroundColor: colors.white,
    minHeight: 52,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  secondaryButtonText: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: "600",
  },
});