import React from "react";
import {
    StyleProp,
    StyleSheet,
    TextInput,
    TextInputProps,
    View,
    ViewStyle,
} from "react-native";

import { radius, spacing } from "../../constants/spacing";
import { useAppTheme } from "../../hooks/useAppTheme";

type Props = TextInputProps & {
  containerStyle?: StyleProp<ViewStyle>;
};

export default function AppInput({ containerStyle, style, ...props }: Props) {
  const theme = useAppTheme();

  return (
    <View style={containerStyle}>
      <TextInput
        placeholderTextColor={theme.colors.placeholder}
        {...props}
        style={[
          styles.input,
          {
            backgroundColor: theme.colors.inputBg,
            borderColor: theme.colors.border,
            color: theme.colors.text,
          },
          style, // 🔥 important
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    fontSize: 15,
  },
});