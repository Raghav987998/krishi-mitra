import React from "react";
import {
    Pressable,
    StyleProp,
    StyleSheet,
    TextStyle,
    ViewStyle,
} from "react-native";

import { radius, spacing } from "../../constants/spacing";
import { useAppTheme } from "../../hooks/useAppTheme";
import AppText from "./AppText";

type Props = {
  title: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "outline";
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
};

export default function AppButton({
  title,
  onPress,
  variant = "primary",
  style,
  textStyle,
  disabled = false,
}: Props) {
  const theme = useAppTheme();

  const backgroundColor =
    variant === "primary"
      ? theme.colors.primary
      : variant === "secondary"
      ? theme.colors.primarySoft
      : "transparent";

  const textColor =
    variant === "primary" ? theme.colors.white : theme.colors.text;

  const borderColor =
    variant === "outline" ? theme.colors.border : "transparent";

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor,
          borderColor,
          opacity: disabled ? 0.6 : pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      <AppText style={[styles.text, { color: textColor }, textStyle]}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },
  text: {
    fontSize: 15,
    fontWeight: "700",
  },
});