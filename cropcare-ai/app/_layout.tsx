import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { useAppTheme } from "../src/hooks/useAppTheme";

export default function RootLayout() {
  const theme = useAppTheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* ✅ GLOBAL BACKGROUND */}
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        
        {/* ✅ STATUS BAR AUTO SWITCH */}
        <StatusBar style={theme.isDark ? "light" : "dark"} />

        <Stack
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",

            // 🔥 MOST IMPORTANT LINE
            contentStyle: {
              backgroundColor: theme.colors.background,
            },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="welcome" />
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="language-select" />
          <Stack.Screen name="(tabs)" />

          <Stack.Screen name="advisor/chat" />
          <Stack.Screen name="advisor/recommendation" />
          <Stack.Screen name="advisor/voice-chat" />

          <Stack.Screen name="detect/camera" />
          <Stack.Screen name="detect/preview" />
          <Stack.Screen name="detect/result" />

          <Stack.Screen name="fields/add-field" />
          <Stack.Screen name="fields/field-detail" />
          <Stack.Screen name="fields/field-history" />
          <Stack.Screen name="fields/health-score" />

          <Stack.Screen name="settings/language" />
          <Stack.Screen name="settings/theme" />

          <Stack.Screen name="weather/warning-detail" />
        </Stack>
      </View>
    </GestureHandlerRootView>
  );
}