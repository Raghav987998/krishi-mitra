import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { Platform, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppTheme } from "../../src/hooks/useAppTheme";

export default function TabsLayout() {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();

  const bottomPad = Platform.OS === "android" ? 14 : Math.max(insets.bottom, 8);
  const tabBarHeight = 64 + bottomPad;

  return (
    <Tabs
      screenOptions={{
  headerShown: false,
  tabBarHideOnKeyboard: true,

  tabBarActiveTintColor: theme.colors.primary,
  tabBarInactiveTintColor: theme.colors.subtext,

  tabBarStyle: {
    height: tabBarHeight,
    paddingTop: 2, // 🔥 less padding = icons upar
    paddingBottom: bottomPad,
    backgroundColor: theme.colors.card,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    elevation: 10,
  },

  tabBarItemStyle: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },

  // 🔥 MAIN FIX
  tabBarIconStyle: {
    marginTop: -6,   // 👈 icon UP
    marginBottom: 0,
  },
}}
    >
      {/* HOME */}
      <Tabs.Screen
        name="home"
        options={{
          tabBarLabel: ({ color }) => (
            <Text
              style={{
                color,
                fontSize: 12,
                fontWeight: "700",
              }}
              numberOfLines={1} // ✅ FIX: no wrap
            >
              Home
            </Text>
          ),
          tabBarIcon: ({ color, focused, size }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size ?? 24}
              color={color}
            />
          ),
        }}
      />

      {/* FIELDS */}
      <Tabs.Screen
        name="fields"
        options={{
          tabBarLabel: ({ color }) => (
            <Text
              style={{
                color,
                fontSize: 12,
                fontWeight: "700",
              }}
              numberOfLines={1}
            >
              Fields
            </Text>
          ),
          tabBarIcon: ({ color, focused, size }) => (
            <Ionicons
              name={focused ? "leaf" : "leaf-outline"}
              size={size ?? 24}
              color={color}
            />
          ),
        }}
      />

      {/* PROFILE */}
      <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: ({ color }) => (
            <Text
              style={{
                color,
                fontSize: 12,
                fontWeight: "700",
              }}
              numberOfLines={1} // ✅ FIX: no break
            >
              Profile
            </Text>
          ),
          tabBarIcon: ({ color, focused, size }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={size ?? 24}
              color={color}
            />
          ),
        }}
      />

      {/* HIDDEN ROUTES */}
      <Tabs.Screen name="alerts" options={{ href: null }} />
      <Tabs.Screen name="advisor" options={{ href: null }} />
    </Tabs>
  );
}