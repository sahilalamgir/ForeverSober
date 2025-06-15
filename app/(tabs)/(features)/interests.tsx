import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { FloatingParticles } from "@/components/home/FloatingParticles";

interface OnboardingQuestion {
  id: string;
  question: string;
  description: string;
  icon: string;
  selectedOption: string;
  options: Array<{
    value: string;
    text: string;
    icon: string;
  }>;
}

const ONBOARDING_QUESTIONS: OnboardingQuestion[] = [
  {
    id: "motivation",
    question: "What's your main motivation for quitting alcohol?",
    description:
      "Understanding your primary motivation helps us personalize your journey",
    icon: "target",
    selectedOption: "",
    options: [
      { value: "health", text: "Better health", icon: "heart-pulse" },
      { value: "family", text: "Family relationships", icon: "account-group" },
      { value: "career", text: "Career goals", icon: "briefcase" },
      { value: "growth", text: "Personal growth", icon: "trending-up" },
      { value: "financial", text: "Financial reasons", icon: "currency-usd" },
    ],
  },
  {
    id: "drinking_duration",
    question: "How long have you been drinking regularly?",
    description: "This helps us understand your drinking history",
    icon: "calendar-clock",
    selectedOption: "",
    options: [
      { value: "less_1", text: "Less than 1 year", icon: "calendar" },
      { value: "1_3", text: "1-3 years", icon: "calendar-range" },
      { value: "3_5", text: "3-5 years", icon: "calendar-clock" },
      { value: "5_10", text: "5-10 years", icon: "calendar-multiple" },
      { value: "10_plus", text: "More than 10 years", icon: "calendar-star" },
    ],
  },
  {
    id: "drinking_frequency",
    question: "How often do you currently drink?",
    description:
      "Understanding your current pattern helps us provide better support",
    icon: "chart-line",
    selectedOption: "",
    options: [
      { value: "daily", text: "Daily", icon: "chart-line" },
      {
        value: "several_week",
        text: "Several times a week",
        icon: "chart-bar",
      },
      { value: "weekly", text: "Weekly", icon: "calendar-week" },
      {
        value: "occasionally",
        text: "Occasionally",
        icon: "chart-timeline-variant",
      },
      { value: "rarely", text: "Rarely", icon: "chart-donut" },
    ],
  },
  {
    id: "triggers",
    question: "What triggers your drinking most often?",
    description: "Identifying triggers helps us provide targeted support",
    icon: "lightning-bolt",
    selectedOption: "",
    options: [
      { value: "stress", text: "Stress", icon: "lightning-bolt" },
      { value: "social", text: "Social situations", icon: "account-multiple" },
      { value: "boredom", text: "Boredom", icon: "clock-outline" },
      { value: "emotions", text: "Emotions", icon: "emoticon-sad" },
      { value: "habit", text: "Habit/routine", icon: "repeat" },
    ],
  },
  {
    id: "quit_attempts",
    question: "Have you tried to quit before?",
    description:
      "Previous attempts provide valuable insights for your current journey",
    icon: "refresh",
    selectedOption: "",
    options: [
      {
        value: "first_time",
        text: "This is my first time",
        icon: "numeric-1-circle",
      },
      { value: "once", text: "Once before", icon: "numeric-2-circle" },
      { value: "few_times", text: "A few times", icon: "numeric-3-circle" },
      { value: "many_times", text: "Many times", icon: "repeat" },
      { value: "lost_count", text: "I've lost count", icon: "infinity" },
    ],
  },
  {
    id: "biggest_challenge",
    question: "What's your biggest challenge when trying to quit?",
    description:
      "Understanding challenges helps us provide targeted strategies",
    icon: "shield-alert",
    selectedOption: "",
    options: [
      { value: "withdrawal", text: "Withdrawal symptoms", icon: "medical-bag" },
      {
        value: "social_pressure",
        text: "Social pressure",
        icon: "account-voice",
      },
      { value: "cravings", text: "Cravings", icon: "brain" },
      { value: "lack_support", text: "Lack of support", icon: "hand-heart" },
      { value: "breaking_habits", text: "Breaking habits", icon: "link-off" },
    ],
  },
  {
    id: "support_system",
    question: "How would you rate your current support system?",
    description: "Support level affects your recovery strategy",
    icon: "heart-multiple",
    selectedOption: "",
    options: [
      {
        value: "very_supportive",
        text: "Very supportive",
        icon: "heart-multiple",
      },
      {
        value: "somewhat_supportive",
        text: "Somewhat supportive",
        icon: "heart",
      },
      { value: "neutral", text: "Neutral", icon: "heart-outline" },
      {
        value: "not_supportive",
        text: "Not very supportive",
        icon: "heart-broken",
      },
      { value: "no_support", text: "No support", icon: "heart-off" },
    ],
  },
  {
    id: "difficult_time",
    question: "What time of day do you struggle most?",
    description: "Timing patterns help us schedule appropriate support",
    icon: "clock-time-four",
    selectedOption: "",
    options: [
      { value: "morning", text: "Morning", icon: "weather-sunny" },
      { value: "afternoon", text: "Afternoon", icon: "weather-partly-cloudy" },
      { value: "evening", text: "Evening", icon: "weather-sunset" },
      { value: "night", text: "Night", icon: "weather-night" },
      { value: "varies", text: "It varies", icon: "clock-time-four" },
    ],
  },
  {
    id: "stress_coping",
    question: "How do you typically cope with stress?",
    description:
      "Understanding current coping mechanisms helps us suggest better alternatives",
    icon: "meditation",
    selectedOption: "",
    options: [
      { value: "exercise", text: "Exercise", icon: "run" },
      { value: "meditation", text: "Meditation", icon: "meditation" },
      { value: "talking", text: "Talking to others", icon: "message" },
      {
        value: "drinking",
        text: "Drinking (what I want to change)",
        icon: "glass-cocktail-off",
      },
      {
        value: "no_methods",
        text: "I don't have healthy coping methods",
        icon: "help-circle",
      },
    ],
  },
  {
    id: "living_situation",
    question: "What's your living situation?",
    description:
      "Living environment affects recovery strategies and support needs",
    icon: "home",
    selectedOption: "",
    options: [
      { value: "alone", text: "Live alone", icon: "home" },
      { value: "family", text: "With family", icon: "home-group" },
      { value: "roommates", text: "With roommates", icon: "home-account" },
      { value: "partner", text: "With partner", icon: "home-heart" },
      { value: "other", text: "Other", icon: "home-variant" },
    ],
  },
  {
    id: "tracking_preference",
    question: "What type of tracking appeals to you most?",
    description: "Preferred tracking methods help us customize your experience",
    icon: "chart-line",
    selectedOption: "",
    options: [
      {
        value: "daily_checkins",
        text: "Daily check-ins",
        icon: "calendar-check",
      },
      { value: "mood_tracking", text: "Mood tracking", icon: "emoticon-happy" },
      { value: "milestones", text: "Progress milestones", icon: "trophy" },
      { value: "health", text: "Health improvements", icon: "heart-pulse" },
      { value: "all", text: "All of the above", icon: "star" },
    ],
  },
  {
    id: "learning_style",
    question: "How do you learn best?",
    description:
      "Learning preferences help us deliver content in your preferred format",
    icon: "brain",
    selectedOption: "",
    options: [
      { value: "reading", text: "Reading articles", icon: "book-open" },
      { value: "videos", text: "Watching videos", icon: "play-circle" },
      { value: "interactive", text: "Interactive exercises", icon: "puzzle" },
      { value: "community", text: "Community discussions", icon: "forum" },
      {
        value: "guidance",
        text: "One-on-one guidance",
        icon: "account-supervisor",
      },
    ],
  },
  {
    id: "biggest_fear",
    question: "What's your biggest fear about quitting?",
    description: "Understanding fears helps us address concerns proactively",
    icon: "alert-circle",
    selectedOption: "",
    options: [
      { value: "isolation", text: "Social isolation", icon: "account-remove" },
      {
        value: "not_coping",
        text: "Not being able to cope",
        icon: "emoticon-cry",
      },
      { value: "relapsing", text: "Relapsing", icon: "refresh" },
      {
        value: "missing_fun",
        text: "Missing out on fun",
        icon: "party-popper",
      },
      { value: "facing_problems", text: "Facing my problems", icon: "mirror" },
    ],
  },
  {
    id: "commitment_level",
    question: "How committed are you to this journey?",
    description: "Commitment level helps us tailor the intensity of support",
    icon: "fire",
    selectedOption: "",
    options: [
      { value: "100_committed", text: "100% committed", icon: "fire" },
      { value: "very_committed", text: "Very committed", icon: "thumb-up" },
      {
        value: "moderately_committed",
        text: "Moderately committed",
        icon: "hand-okay",
      },
      {
        value: "somewhat_committed",
        text: "Somewhat committed",
        icon: "emoticon-neutral",
      },
      { value: "exploring", text: "Just exploring options", icon: "compass" },
    ],
  },
];

export default function InterestsScreen() {
  const router = useRouter();
  const [onboardingQuestions, setOnboardingQuestions] =
    useState<OnboardingQuestion[]>(ONBOARDING_QUESTIONS);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadOnboardingAnswers();
  }, []);

  const loadOnboardingAnswers = async () => {
    try {
      const savedOnboardingAnswers = await AsyncStorage.getItem(
        "onboardingAnswers"
      );

      if (savedOnboardingAnswers) {
        const parsed = JSON.parse(savedOnboardingAnswers);
        setOnboardingQuestions((prev) =>
          prev.map((question) => ({
            ...question,
            selectedOption: parsed[question.id] || "",
          }))
        );
      }
    } catch (error) {
      console.error("Error loading onboarding answers:", error);
    }
  };

  const saveOnboardingAnswers = async () => {
    try {
      setIsSaving(true);

      const onboardingAnswersData = onboardingQuestions.reduce(
        (acc, question) => {
          acc[question.id] = question.selectedOption;
          return acc;
        },
        {} as Record<string, string>
      );

      await AsyncStorage.setItem(
        "onboardingAnswers",
        JSON.stringify(onboardingAnswersData)
      );

      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      Alert.alert(
        "✅ Answers Updated",
        "Your recovery journey responses have been saved! This will help us personalize your experience.",
        [{ text: "Great!", onPress: () => router.push("/profile") }]
      );
    } catch (error) {
      console.error("Error saving onboarding answers:", error);
      Alert.alert("Error", "Failed to save your responses. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const updateOnboardingAnswer = async (questionId: string, value: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    setOnboardingQuestions((prev) =>
      prev.map((question) =>
        question.id === questionId
          ? { ...question, selectedOption: value }
          : question
      )
    );
  };

  const answeredCount = onboardingQuestions.filter(
    (q) => q.selectedOption !== ""
  ).length;

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.15)",
          "rgba(0, 0, 0, 0.95)",
          "rgba(59, 130, 246, 0.1)",
          "rgba(0, 0, 0, 1)",
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <FloatingParticles />

      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "left", "right", "bottom"]}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push("/profile")}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={24}
              color="#3B82F6"
            />
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <ThemedText style={styles.headerTitle}>
              Recovery Questions
            </ThemedText>
            <ThemedText style={styles.headerSubtitle}>
              {answeredCount} of {onboardingQuestions.length} answered
            </ThemedText>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Onboarding Questions */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>
              Recovery Journey Questions
            </ThemedText>
            <ThemedText style={styles.sectionSubtitle}>
              Update your answers to personalize your recovery experience
            </ThemedText>

            {onboardingQuestions.map((question) => (
              <View key={question.id} style={styles.questionCard}>
                <LinearGradient
                  colors={[
                    "rgba(16, 185, 129, 0.08)",
                    "rgba(16, 185, 129, 0.04)",
                  ]}
                  style={styles.questionGradient}
                >
                  <View style={styles.questionHeader}>
                    <View style={styles.questionIconContainer}>
                      <MaterialCommunityIcons
                        name={question.icon as any}
                        size={20}
                        color="#10B981"
                      />
                    </View>
                    <View style={styles.questionTextContainer}>
                      <ThemedText style={styles.questionTitle}>
                        {question.question}
                      </ThemedText>
                      <ThemedText style={styles.questionDescription}>
                        {question.description}
                      </ThemedText>
                    </View>
                  </View>

                  <View style={styles.questionOptions}>
                    {question.options.map((option) => (
                      <TouchableOpacity
                        key={option.value}
                        style={[
                          styles.questionOption,
                          question.selectedOption === option.value &&
                            styles.questionOptionSelected,
                        ]}
                        onPress={() =>
                          updateOnboardingAnswer(question.id, option.value)
                        }
                        activeOpacity={0.8}
                      >
                        <View style={styles.questionOptionContent}>
                          <MaterialCommunityIcons
                            name={option.icon as any}
                            size={16}
                            color={
                              question.selectedOption === option.value
                                ? "#FFFFFF"
                                : "#10B981"
                            }
                          />
                          <ThemedText
                            style={[
                              styles.questionOptionText,
                              question.selectedOption === option.value &&
                                styles.questionOptionTextSelected,
                            ]}
                          >
                            {option.text}
                          </ThemedText>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                </LinearGradient>
              </View>
            ))}
          </View>

          {/* Save Button */}
          <View style={styles.saveContainer}>
            <TouchableOpacity
              style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
              onPress={saveOnboardingAnswers}
              disabled={isSaving}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={
                  isSaving
                    ? ["rgba(59, 130, 246, 0.5)", "rgba(59, 130, 246, 0.4)"]
                    : ["#3B82F6", "#2563EB", "#1D4ED8"]
                }
                style={styles.saveGradient}
              >
                {isSaving ? (
                  <MaterialCommunityIcons
                    name="loading"
                    size={20}
                    color="#FFFFFF"
                  />
                ) : (
                  <MaterialCommunityIcons
                    name="check"
                    size={20}
                    color="#FFFFFF"
                  />
                )}
                <ThemedText style={styles.saveText}>
                  {isSaving ? "Saving..." : "Save Answers"}
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  headerSubtitle: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 16,
    paddingLeft: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    marginBottom: 16,
  },
  questionCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  questionGradient: {
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 16,
  },
  questionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  questionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  questionTextContainer: {
    flex: 1,
  },
  questionTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 4,
  },
  questionDescription: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    lineHeight: 18,
  },
  questionOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  questionOption: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  questionOptionSelected: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
  },
  questionOptionContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  questionOptionText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  questionOptionTextSelected: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  saveContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  saveButton: {
    borderRadius: 25,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 32,
    gap: 8,
  },
  saveText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
