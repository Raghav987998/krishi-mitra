import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppHeader from "../../src/components/common/AppHeader";
import AppText from "../../src/components/common/AppText";
import { globalStyles } from "../../src/constants/globalStyles";
import { useTranslation } from "../../src/hooks/useTranslation";

export default function PreviewScreen() {
  const params = useLocalSearchParams<{ imageUri?: string; image?: string }>();
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);

  const imageUri = useMemo(() => {
    return String(params.imageUri || params.image || "");
  }, [params.imageUri, params.image]);

  const handleAnalyze = async () => {
    try {
      if (!imageUri) {
        throw new Error("Image not found");
      }

      setLoading(true);

      router.push({
        pathname: "/detect/result",
        params: { imageUri },
      });
    } catch (error) {
      alert(t("analysisFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={globalStyles.screen}>
      <AppHeader title={t("cropPreview")} showBack />

      <View style={globalStyles.container}>
        <View style={styles.card}>
          <AppText style={styles.title}>{t("crop")}</AppText>

          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.image} />
          ) : (
            <View style={styles.emptyState}>
              <AppText style={styles.emptyText}>No image selected.</AppText>
            </View>
          )}

          {loading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator size="large" color="#1F7A3D" />
              <AppText style={styles.loadingText}>{t("analyzing")}</AppText>
            </View>
          ) : (
            <>
              <TouchableOpacity
                style={[globalStyles.primaryButton, !imageUri && styles.disabledBtn]}
                onPress={handleAnalyze}
                activeOpacity={0.85}
                disabled={!imageUri}
              >
                <AppText style={globalStyles.primaryButtonText}>
                  {t("analyzeDisease")}
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.retryBtn}
                onPress={() => router.back()}
                activeOpacity={0.85}
              >
                <AppText style={styles.retryText}>{t("retakePhoto")}</AppText>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: 320,
    borderRadius: 14,
    marginBottom: 14,
    resizeMode: "cover",
  },
  emptyState: {
    width: "100%",
    height: 220,
    borderRadius: 14,
    marginBottom: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F3F4F6",
  },
  emptyText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#6B7280",
  },
  loadingBox: {
    marginTop: 10,
    alignItems: "center",
    gap: 10,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: "600",
  },
  retryBtn: {
    marginTop: 12,
    alignItems: "center",
  },
  retryText: {
    color: "#1F7A3D",
    fontWeight: "700",
    fontSize: 15,
  },
  disabledBtn: {
    opacity: 0.6,
  },
});