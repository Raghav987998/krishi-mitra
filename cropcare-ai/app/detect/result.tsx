import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";

import AppButton from "../../src/components/common/AppButton";
import AppCard from "../../src/components/common/AppCard";
import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { detectDisease } from "../../src/services/api";
import { generateGeminiAdvisory } from "../../src/utils/gemini";

type PredictionResponse = {
  disease?: string;
  prediction?: string;
  class?: string;
  label?: string;
  confidence?: number | string;
  remedy?: string;
  treatment?: string;
  advisory?: string;
  solution?: string;
  precautions?: string[];
  recommendations?: string[];
  message?: string;
  warning?: string;
  prevention?: string;
  risk_level?: string;
  crop_age?: string;
  irrigation?: string;
  field_id?: string;
  city?: string;
  weather?: {
    temp?: number;
    humidity?: number;
    condition?: string;
    error?: string;
  };
  [key: string]: any;
};

export default function ResultScreen() {
  const theme = useAppTheme();
  const { imageUri } = useLocalSearchParams<{ imageUri?: string }>();

  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState("");
  const [aiAdvice, setAiAdvice] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    const runPrediction = async () => {
      try {
        if (!imageUri) {
          setError("Image not found.");
          return;
        }

        const response = await detectDisease(String(imageUri));
        setResult(response || {});

        try {
          setAiLoading(true);

          const aiResponse = await generateGeminiAdvisory({
            disease: response?.disease,
            risk_level: response?.risk_level,
            weather: response?.weather,
            advisory:
              response?.advisory ||
              response?.solution_en ||
              response?.solution ||
              response?.message,
            prevention: response?.prevention,
            crop_age: response?.crop_age,
            irrigation: response?.irrigation,
            city: response?.city,
          });

          setAiAdvice(aiResponse);
        } catch (geminiError) {
          console.log("Gemini error:", geminiError);
          setAiAdvice("");
        } finally {
          setAiLoading(false);
        }
      } catch (err: any) {
        setError(err?.message || "Something went wrong while predicting.");
      } finally {
        setLoading(false);
      }
    };

    runPrediction();
  }, [imageUri]);

  const diseaseName = useMemo(() => {
    return (
      result?.disease ||
      result?.prediction ||
      result?.class ||
      result?.label ||
      "No disease detected"
    );
  }, [result]);

  const advisoryText = useMemo(() => {
    return (
      result?.remedy ||
      result?.treatment ||
      result?.advisory ||
      result?.solution ||
      result?.solution_en ||
      result?.message ||
      ""
    );
  }, [result]);

  const confidenceText = useMemo(() => {
    if (result?.confidence === undefined || result?.confidence === null) {
      return "";
    }

    const num =
      typeof result.confidence === "string"
        ? Number(result.confidence)
        : result.confidence;

    if (Number.isNaN(num)) {
      return String(result.confidence);
    }

    if (num <= 1) {
      return `${(num * 100).toFixed(2)}%`;
    }

    return `${num.toFixed(2)}%`;
  }, [result]);

  const recommendationList = useMemo(() => {
    if (Array.isArray(result?.precautions) && result.precautions.length > 0) {
      return result.precautions;
    }

    if (
      Array.isArray(result?.recommendations) &&
      result.recommendations.length > 0
    ) {
      return result.recommendations;
    }

    return [];
  }, [result]);

  return (
    <ScreenWrapper scroll>
      <AppHeader title="Detection Result" showBack />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {!!imageUri && (
          <Image source={{ uri: String(imageUri) }} style={styles.image} />
        )}

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <AppText style={styles.loadingText}>Analyzing crop image...</AppText>
          </View>
        ) : error ? (
          <AppCard>
            <AppText style={[styles.label, { color: theme.colors.danger }]}>
              Error
            </AppText>
            <AppText>{error}</AppText>

            <View style={styles.buttonGap}>
              <AppButton title="Try Again" onPress={() => router.back()} />
            </View>
          </AppCard>
        ) : (
          <View style={styles.gap}>
            <AppCard>
              <AppText style={styles.label}>Disease</AppText>
              <AppText style={styles.value}>{diseaseName}</AppText>
            </AppCard>

            {!!confidenceText && (
              <AppCard>
                <AppText style={styles.label}>Confidence</AppText>
                <AppText style={styles.value}>{confidenceText}</AppText>
              </AppCard>
            )}

            {!!result?.risk_level && (
              <AppCard>
                <AppText style={styles.label}>Risk Level</AppText>
                <AppText style={styles.value}>{result.risk_level}</AppText>
              </AppCard>
            )}

            {!!result?.warning && (
              <AppCard>
                <AppText
                  style={[
                    styles.label,
                    { color: theme.colors.warning || theme.colors.primary },
                  ]}
                >
                  Warning
                </AppText>
                <AppText style={styles.value}>{result.warning}</AppText>
              </AppCard>
            )}

            {!!advisoryText && (
              <AppCard>
                <AppText style={styles.label}>Advisory</AppText>
                <AppText style={styles.value}>{advisoryText}</AppText>
              </AppCard>
            )}

            {aiLoading ? (
              <AppCard>
                <AppText style={styles.label}>AI Advisory</AppText>
                <ActivityIndicator color={theme.colors.primary} />
              </AppCard>
            ) : !!aiAdvice && (
              <AppCard>
                <AppText style={styles.label}>AI Advisory</AppText>
                <AppText style={styles.value}>{aiAdvice}</AppText>
              </AppCard>
            )}

            {!!result?.prevention && (
              <AppCard>
                <AppText style={styles.label}>Prevention</AppText>
                <AppText style={styles.value}>{result.prevention}</AppText>
              </AppCard>
            )}

            {!!result?.weather && (
              <AppCard>
                <AppText style={styles.label}>Weather</AppText>

                {result.weather.temp !== undefined && result.weather.temp !== null && (
                  <AppText style={styles.listItem}>
                    🌡 Temperature: {result.weather.temp}°C
                  </AppText>
                )}

                {result.weather.humidity !== undefined &&
                  result.weather.humidity !== null && (
                    <AppText style={styles.listItem}>
                      💧 Humidity: {result.weather.humidity}%
                    </AppText>
                  )}

                {!!result.weather.condition && (
                  <AppText style={styles.listItem}>
                    ☁ Condition: {result.weather.condition}
                  </AppText>
                )}
              </AppCard>
            )}

            {(!!result?.crop_age || !!result?.irrigation || !!result?.field_id || !!result?.city) && (
              <AppCard>
                <AppText style={styles.label}>Field Context</AppText>

                {!!result?.crop_age && (
                  <AppText style={styles.listItem}>
                    • Crop Age: {result.crop_age}
                  </AppText>
                )}

                {!!result?.irrigation && (
                  <AppText style={styles.listItem}>
                    • Irrigation: {result.irrigation}
                  </AppText>
                )}

                {!!result?.field_id && (
                  <AppText style={styles.listItem}>
                    • Field ID: {result.field_id}
                  </AppText>
                )}

                {!!result?.city && (
                  <AppText style={styles.listItem}>
                    • City: {result.city}
                  </AppText>
                )}
              </AppCard>
            )}

            {recommendationList.length > 0 && (
              <AppCard>
                <AppText style={styles.label}>Precautions</AppText>
                {recommendationList.map((item: string, index: number) => (
                  <AppText key={`${item}-${index}`} style={styles.listItem}>
                    • {item}
                  </AppText>
                ))}
              </AppCard>
            )}

            <AppCard>
              <AppText style={styles.label}>Raw Response</AppText>
              <AppText style={styles.rawText}>
                {JSON.stringify(result, null, 2)}
              </AppText>
            </AppCard>

            <AppButton
              title="Scan Another Image"
              onPress={() => router.replace("/(tabs)/home")}
            />
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  image: {
    width: "100%",
    height: 240,
    borderRadius: 16,
    marginBottom: spacing.md,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: spacing.sm,
  },
  gap: {
    gap: spacing.md,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.7,
  },
  value: {
    fontSize: 16,
    lineHeight: 24,
  },
  listItem: {
    marginBottom: 6,
    lineHeight: 22,
  },
  rawText: {
    fontSize: 13,
    lineHeight: 20,
  },
  buttonGap: {
    marginTop: spacing.md,
  },
});