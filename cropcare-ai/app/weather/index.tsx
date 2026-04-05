import React, { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import AppCard from "../../src/components/common/AppCard";
import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { spacing } from "../../src/constants/spacing";
import { API_BASE_URL } from "../../src/services/api";

export default function WeatherScreen() {
  const theme = useAppTheme();

  const [city, setCity] = useState("Mohali");
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `${API_BASE_URL}/weather?city=${city}`
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Failed to fetch weather");
      }

      setWeather(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper scroll>
      <AppHeader title="Weather" />

      <View style={styles.container}>
        {/* 🔍 CITY INPUT */}
        <TextInput
          placeholder="Enter city (e.g. Mohali)"
          value={city}
          onChangeText={setCity}
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
              color: theme.colors.text,
            },
          ]}
        />

        {/* 🔘 BUTTON */}
        <TouchableOpacity
          style={styles.button}
          onPress={fetchWeather}
          activeOpacity={0.8}
        >
          <AppText style={styles.buttonText}>Get Weather</AppText>
        </TouchableOpacity>

        {/* ⏳ LOADING */}
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
          </View>
        )}

        {/* ❌ ERROR */}
        {!!error && (
          <AppCard>
            <AppText style={{ color: "red" }}>{error}</AppText>
          </AppCard>
        )}

        {/* 🌦 WEATHER DATA */}
        {weather && (
          <View style={styles.gap}>
            <AppCard>
              <AppText style={styles.label}>Temperature</AppText>
              <AppText style={styles.value}>
                🌡 {weather.temp}°C
              </AppText>
            </AppCard>

            <AppCard>
              <AppText style={styles.label}>Humidity</AppText>
              <AppText style={styles.value}>
                💧 {weather.humidity}%
              </AppText>
            </AppCard>

            <AppCard>
              <AppText style={styles.label}>Condition</AppText>
              <AppText style={styles.value}>
                ☁ {weather.condition}
              </AppText>
            </AppCard>

            {/* ⚠️ RISK LOGIC */}
            {weather.humidity > 80 && (
              <AppCard>
                <AppText style={styles.label}>Risk</AppText>
                <AppText style={styles.value}>
                  ⚠️ High humidity → Fungal disease risk high
                </AppText>
              </AppCard>
            )}
          </View>
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  button: {
    backgroundColor: "#1F7A3D",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
  center: {
    marginTop: 20,
    alignItems: "center",
  },
  gap: {
    gap: spacing.md,
  },
  label: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 6,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
  },
});