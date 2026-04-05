import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "../../src/components/common/AppText";
import { globalStyles } from "../../src/constants/globalStyles";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView | null>(null);

  const [capturing, setCapturing] = useState(false);
  const [uploading, setUploading] = useState(false);

  const openPreview = (uri: string) => {
    if (!uri) return;

    router.push({
      pathname: "/detect/preview",
      params: { imageUri: uri },
    });
  };

  const takePhoto = async () => {
    try {
      if (!cameraRef.current || capturing) return;

      setCapturing(true);

      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
      });

      if (!photo?.uri) {
        Alert.alert("Capture Failed", "Unable to capture image. Please try again.");
        return;
      }

      openPreview(photo.uri);
    } catch (error) {
      Alert.alert("Error", "Something went wrong while capturing the image.");
    } finally {
      setCapturing(false);
    }
  };

  const pickImage = async () => {
    try {
      if (uploading) return;

      setUploading(true);

      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"] as any,
        quality: 0.8,
        allowsEditing: false,
      });

      if (!res.canceled && res.assets?.length > 0) {
        openPreview(res.assets[0].uri);
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong while selecting the image.");
    } finally {
      setUploading(false);
    }
  };

  const handleGrantPermission = async () => {
    try {
      const res = await requestPermission();

      if (!res.granted) {
        Alert.alert(
          "Permission Required",
          "Camera permission is required to capture crop images."
        );
      }
    } catch (error) {
      Alert.alert("Error", "Unable to request camera permission.");
    }
  };

  if (!permission) {
    return (
      <SafeAreaView style={globalStyles.screen}>
        <View style={[globalStyles.container, styles.centerContent]}>
          <ActivityIndicator size="large" />
          <AppText style={styles.infoText}>Checking camera permission...</AppText>
        </View>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={globalStyles.screen}>
        <View style={[globalStyles.container, styles.centerContent]}>
          <AppText style={styles.permissionTitle}>Camera Permission Required</AppText>
          <AppText style={styles.infoText}>
            Crop image scan karne ke liye camera permission allow karni hogi.
          </AppText>

          <TouchableOpacity
            style={globalStyles.primaryButton}
            onPress={handleGrantPermission}
            activeOpacity={0.85}
          >
            <AppText style={globalStyles.primaryButtonText}>
              Grant Permission
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.uploadOnlyBtn]}
            onPress={pickImage}
            activeOpacity={0.85}
          >
            <AppText style={styles.uploadOnlyText}>
              {uploading ? "Opening Gallery..." : "Upload from Gallery"}
            </AppText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <View style={styles.container}>
        <CameraView ref={cameraRef} style={styles.camera} facing="back" />

        <View style={styles.overlayTop}>
          <AppText style={styles.headerText}>Crop Disease Scan</AppText>
          <AppText style={styles.subText}>
            Capture or upload a clear crop leaf image
          </AppText>
        </View>

        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={pickImage}
            activeOpacity={0.85}
            disabled={uploading}
          >
            <AppText style={styles.actionText}>
              {uploading ? "Opening..." : "Upload"}
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.captureOuter}
            onPress={takePhoto}
            activeOpacity={0.9}
            disabled={capturing}
          >
            <View style={styles.captureInner}>
              {capturing && <ActivityIndicator />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.back()}
            activeOpacity={0.85}
          >
            <AppText style={styles.actionText}>Back</AppText>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  overlayTop: {
    position: "absolute",
    top: 20,
    left: 16,
    right: 16,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  headerText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },
  subText: {
    color: "#E5E7EB",
    fontSize: 13,
    marginTop: 4,
  },
  bottomBar: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 28,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionButton: {
    minWidth: 86,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#1F7A3D",
    borderRadius: 14,
    alignItems: "center",
  },
  actionText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  captureOuter: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: "rgba(255,255,255,0.28)",
    alignItems: "center",
    justifyContent: "center",
  },
  captureInner: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    gap: 16,
  },
  permissionTitle: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  infoText: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    opacity: 0.8,
  },
  uploadOnlyBtn: {
    backgroundColor: "#E8F3EC",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  uploadOnlyText: {
    color: "#1F7A3D",
    fontSize: 14,
    fontWeight: "700",
  },
});