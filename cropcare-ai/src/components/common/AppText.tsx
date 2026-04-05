import React from "react";
import { StyleProp, StyleSheet, Text, TextProps, TextStyle } from "react-native";
import { useAppTheme } from "../../hooks/useAppTheme";

type Props = TextProps & {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
};

export default function AppText({ children, style, ...props }: Props) {
  const theme = useAppTheme();

  return (
    <Text
      {...props}
      style={[styles.text, { color: theme.colors.text }, style]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
  },
});