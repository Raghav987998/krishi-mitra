import { useLocalSearchParams } from "expo-router";
import * as Speech from "expo-speech";
import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import AppButton from "../../src/components/common/AppButton";
import AppHeader from "../../src/components/common/AppHeader";
import AppInput from "../../src/components/common/AppInput";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";

function getVoiceReply(question: string) {
  const q = question.trim().toLowerCase();

  if (q.includes("yellow") || q.includes("leaf")) {
    return "Leaf yellowing may be caused by nutrient deficiency, overwatering, root stress, or disease pressure. Check soil drainage, inspect affected leaves, and use crop-specific nutrient spray if needed.";
  }

  if (q.includes("fungus")) {
    return "For fungal issues, remove infected leaves, avoid excess moisture, and apply the recommended fungicide in the correct dose. Spray in the morning or evening for better results.";
  }

  if (q.includes("pest")) {
    return "First identify the pest infestation level. You can use neem-based spray or a recommended pesticide in the correct dose. Avoid overdose.";
  }

  if (q.includes("spot") || q.includes("spots")) {
    return "Leaf spots may be caused by bacterial or fungal problems. Reduce overhead watering and follow crop-specific disease treatment guidance.";
  }

  return "For better advice, please provide crop name, visible symptoms, affected part, irrigation condition, and if possible a crop image.";
}

export default function VoiceChatScreen() {
  const theme = useAppTheme();
  const params = useLocalSearchParams<{ seedQuestion?: string }>();

  const [spokenText, setSpokenText] = useState(params.seedQuestion || "");
  const [reply, setReply] = useState(
    "Ask your crop question by voice or type it below. The AI can also speak the answer back to you."
  );
  const [isListeningMock, setIsListeningMock] = useState(false);

  const canSubmit = useMemo(() => spokenText.trim().length > 0, [spokenText]);

  const handleGenerateReply = () => {
    if (!canSubmit) return;

    const nextReply = getVoiceReply(spokenText);
    setReply(nextReply);

    Speech.stop();
    Speech.speak(nextReply, {
      language: "en-IN",
      pitch: 1,
      rate: 0.95,
    });
  };

  const handleStopVoice = () => {
    Speech.stop();
  };

  const handleMicPress = () => {
    setIsListeningMock((prev) => !prev);

    // Mock voice input for now.
    // Replace later with actual speech-to-text integration.
    if (!isListeningMock && !spokenText.trim()) {
      setSpokenText("Please suggest treatment for fungus in wheat crop");
    }
  };

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <AppHeader title="Voice Chat" showBack />

      <View
        style={[
          styles.heroCard,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <AppText style={styles.heroTitle}>Speak with AI Advisor</AppText>
        <AppText style={[styles.heroSubtitle, { color: theme.colors.subtext }]}>
          Use the microphone if you do not want to type. The AI can speak the
          answer back after generating a reply.
        </AppText>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Pressable
          onPress={handleMicPress}
          style={[
            styles.micButton,
            {
              backgroundColor: isListeningMock
                ? theme.colors.primary
                : theme.colors.primarySoft,
              borderColor: theme.colors.primary,
            },
          ]}
        >
          <AppText
            style={[
              styles.micText,
              {
                color: isListeningMock
                  ? theme.colors.white
                  : theme.colors.primary,
              },
            ]}
          >
            {isListeningMock ? "Listening..." : "Tap Microphone"}
          </AppText>
        </Pressable>

        <AppText style={[styles.helperText, { color: theme.colors.subtext }]}>
          After speech-to-text is connected, your spoken question will appear
          here automatically.
        </AppText>

        <AppInput
          placeholder="Recognized voice text or typed question..."
          value={spokenText}
          onChangeText={setSpokenText}
          multiline
          numberOfLines={5}
          style={styles.textArea}
        />

        <View style={styles.buttonGroup}>
          <AppButton
            title="Get Voice Reply"
            onPress={handleGenerateReply}
            disabled={!canSubmit}
          />
          <AppButton
            title="Stop Voice"
            variant="outline"
            onPress={handleStopVoice}
          />
        </View>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <AppText style={styles.sectionTitle}>AI Spoken Reply</AppText>
        <AppText style={styles.replyText}>{reply}</AppText>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: spacing.xl,
  },
  heroCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: spacing.xs,
  },
  heroSubtitle: {
    fontSize: 14,
    lineHeight: 22,
  },
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  micButton: {
    height: 86,
    borderRadius: 43,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  micText: {
    fontSize: 18,
    fontWeight: "800",
  },
  helperText: {
    fontSize: 13,
    lineHeight: 20,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  buttonGroup: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
  },
  replyText: {
    fontSize: 15,
    lineHeight: 24,
  },
});