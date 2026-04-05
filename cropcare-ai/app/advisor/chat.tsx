import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  View
} from "react-native";

import AppButton from "../../src/components/common/AppButton";
import AppHeader from "../../src/components/common/AppHeader";
import AppInput from "../../src/components/common/AppInput";
import AppText from "../../src/components/common/AppText";
import ScreenWrapper from "../../src/components/common/ScreenWrapper";
import { spacing } from "../../src/constants/spacing";
import { useAppTheme } from "../../src/hooks/useAppTheme";
import { useTranslation } from "../../src/hooks/useTranslation";

const quickQuestions = [
  "Leaf yellow ho rahi hai, kya karun?",
  "Wheat crop me fungus ka treatment batao",
  "Paddy ke leaves par brown spots hain",
  "Best spray for pest control?",
];

function getAdvisorReply(question: string) {
  const q = question.trim().toLowerCase();

  if (q.includes("yellow") || q.includes("leaf")) {
    return {
      title: "Possible Leaf Yellowing Issue",
      summary:
        "Leaf yellowing may be caused by nutrient deficiency, overwatering, root stress, or disease pressure.",
      recommendation:
        "Check soil drainage, inspect damaged leaves, and consider a crop-specific nutrient spray if needed.",
      confidence: "78%",
      category: "Leaf Stress",
      reply:
        "Leaf yellowing may be caused by nutrient deficiency, overwatering, root stress, or disease pressure. Check soil drainage, inspect the leaves, and use crop-specific nutrients if needed.",
    };
  }

  if (q.includes("fungus")) {
    return {
      title: "Possible Fungal Infection",
      summary:
        "The symptoms may be related to fungal infection caused by moisture and poor airflow.",
      recommendation:
        "Remove infected leaves, reduce excess moisture, and apply the recommended fungicide in the correct dose.",
      confidence: "82%",
      category: "Fungal Disease",
      reply:
        "For fungal issues, remove infected leaves, avoid excess moisture, and apply the recommended fungicide at the proper dose. Spray during morning or evening.",
    };
  }

  if (q.includes("pest")) {
    return {
      title: "Possible Pest Infestation",
      summary:
        "The crop may be affected by pest infestation and needs inspection of leaves and stems.",
      recommendation:
        "Identify infestation level first, then use neem-based spray or recommended pesticide in the proper dose.",
      confidence: "75%",
      category: "Pest Control",
      reply:
        "For pest control, first identify the infestation level. Use neem-based spray or recommended pesticide at the correct dose. Avoid overdose.",
    };
  }

  if (q.includes("spot") || q.includes("spots")) {
    return {
      title: "Possible Leaf Spot Problem",
      summary:
        "Leaf spots may be caused by bacterial or fungal issues depending on the spread pattern.",
      recommendation:
        "Reduce overhead watering and follow crop-specific fungicide or bactericide guidance.",
      confidence: "80%",
      category: "Leaf Spot",
      reply:
        "Leaf spots may be caused by bacterial or fungal problems. Reduce overhead watering and follow crop-specific disease treatment guidance.",
    };
  }

  return {
    title: "Need More Field Details",
    summary:
      "The issue can be understood better with more field and crop information.",
    recommendation:
      "Provide crop name, symptoms, affected part, irrigation condition, and if possible a disease image for better accuracy.",
    confidence: "61%",
    category: "General Advisory",
    reply:
      "For better advice, please share crop name, symptoms, affected part, irrigation condition, and if possible a disease image.",
  };
}

export default function AdvisorChatScreen() {
  const theme = useAppTheme();
  const { t } = useTranslation();

  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState(
    "Write your crop problem here. I can help with disease, treatment, fertilizer, spray, pest control, and preventive advice."
  );

  const canAsk = useMemo(() => question.trim().length > 0, [question]);

  const handleAsk = () => {
    if (!canAsk) return;

    const result = getAdvisorReply(question);
    setReply(result.reply);
  };

  const handleQuickQuestion = (text: string) => {
    setQuestion(text);
  };

  const handleOpenRecommendation = () => {
    if (!canAsk) return;

    const result = getAdvisorReply(question);

    router.push({
      pathname: "/advisor/recommendation",
      params: {
        question,
        title: result.title,
        summary: result.summary,
        recommendation: result.recommendation,
        confidence: result.confidence,
        category: result.category,
      },
    });
  };

  const handleOpenVoiceChat = () => {
    router.push({
      pathname: "/advisor/voice-chat",
      params: {
        seedQuestion: question || "",
      },
    });
  };

  return (
    <ScreenWrapper scroll contentContainerStyle={styles.contentContainer}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <AppHeader title={t("advisorTitle")} showBack />

        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <AppText style={styles.heroTitle}>{t("advisorTitle")}</AppText>
          <AppText style={[styles.heroSubtitle, { color: theme.colors.subtext }]}>
            Ask about crop disease, pest issues, fertilizer, irrigation, spray,
            or treatment recommendations.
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
          <AppText style={styles.sectionTitle}>{t("askYourQuestion")}</AppText>

          <AppInput
            placeholder="Example: Tomato leaves have black spots..."
            value={question}
            onChangeText={setQuestion}
            multiline
            numberOfLines={5}
            style={styles.textArea}
          />

          <View style={styles.buttonGroup}>
            <AppButton
              title="Ask AI Advisor"
              onPress={handleAsk}
              disabled={!canAsk}
            />

            <AppButton
              title="Recommendation"
              onPress={handleOpenRecommendation}
              disabled={!canAsk}
            />

            <AppButton
              title="Voice Chat"
              onPress={handleOpenVoiceChat}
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
          <AppText style={styles.sectionTitle}>Quick Questions</AppText>

          <View style={styles.quickWrap}>
            {quickQuestions.map((item) => (
              <Pressable
                key={item}
                style={[
                  styles.quickChip,
                  {
                    backgroundColor: theme.colors.cardSoft,
                    borderColor: theme.colors.border,
                  },
                ]}
                onPress={() => handleQuickQuestion(item)}
              >
                <AppText style={styles.quickChipText}>{item}</AppText>
              </Pressable>
            ))}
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
          <AppText style={styles.sectionTitle}>AI Response</AppText>
          <AppText style={styles.replyText}>{reply}</AppText>
        </View>
      </KeyboardAvoidingView>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  buttonGroup: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  quickWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  quickChip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  quickChipText: {
    fontSize: 13,
    fontWeight: "700",
  },
  replyText: {
    fontSize: 15,
    lineHeight: 24,
  },
});