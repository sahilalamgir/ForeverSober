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
    id: "gender",
    question: "What's your gender?",
    description: "We ask about gender to tailor health insights",
    icon: "account",
    selectedOption: "",
    options: [
      { value: "Male", text: "Male", icon: "account" },
      { value: "Female", text: "Female", icon: "account" },
      { value: "Other", text: "Other", icon: "account" },
      { value: "Prefer not to say", text: "Prefer not to say", icon: "account" },
    ],
  },
  {
    id: "relationshipStatus",
    question: "What's your relationship status?",
    description: "Understanding your support system helps us personalize your journey",
    icon: "heart",
    selectedOption: "",
    options: [
      { value: "Married", text: "Married", icon: "heart" },
      { value: "In a relationship", text: "In a relationship", icon: "heart" },
      { value: "Single", text: "Single", icon: "heart" },
    ],
  },
  {
    id: "preferences",
    question: "What's your living environment?",
    description: "Your environment affects your recovery journey",
    icon: "home",
    selectedOption: "",
    options: [
      { value: "Country", text: "Country", icon: "home" },
      { value: "Suburbs", text: "Suburbs", icon: "home" },
      { value: "City", text: "City", icon: "home" },
    ],
  },
  {
    id: "motivations",
    question: "What's your main motivation for quitting alcohol?",
    description: "Understanding your motivation helps us provide better support",
    icon: "target",
    selectedOption: "",
    options: [
      { value: "Better health and sleep", text: "Better health and sleep", icon: "heart-pulse" },
      { value: "Improve relationships", text: "Improve relationships", icon: "account-group" },
      { value: "Achieve career goals", text: "Achieve career goals", icon: "briefcase" },
      { value: "Save money", text: "Save money", icon: "currency-usd" },
      { value: "Lose weight", text: "Lose weight", icon: "scale" },
    ],
  },
  {
    id: "challenges",
    question: "What's your biggest challenge when trying to quit?",
    description: "Understanding challenges helps us provide targeted strategies",
    icon: "shield-alert",
    selectedOption: "",
    options: [
      { value: "Withdrawal symptoms", text: "Withdrawal symptoms", icon: "medical-bag" },
      { value: "Social pressure", text: "Social pressure", icon: "account-voice" },
      { value: "Cravings", text: "Cravings", icon: "brain" },
      { value: "Lack of support", text: "Lack of support", icon: "hand-heart" },
      { value: "Breaking habits", text: "Breaking habits", icon: "link-off" },
    ],
  },
  {
    id: "coping",
    question: "How do you typically cope with stress?",
    description: "Understanding current coping mechanisms helps us suggest better alternatives",
    icon: "meditation",
    selectedOption: "",
    options: [
      { value: "Exercise", text: "Exercise", icon: "run" },
      { value: "Meditation", text: "Meditation", icon: "meditation" },
      { value: "Talking to others", text: "Talking to others", icon: "message" },
      { value: "Drinking (what I want to change)", text: "Drinking (what I want to change)", icon: "glass-cocktail-off" },
      { value: "I don't have healthy coping methods", text: "I don't have healthy coping methods", icon: "help-circle" },
    ],
  },
  {
    id: "concerns",
    question: "What's your biggest fear about quitting?",
    description: "Understanding fears helps us address concerns proactively",
    icon: "alert-circle",
    selectedOption: "",
    options: [
      { value: "Social isolation", text: "Social isolation", icon: "account-remove" },
      { value: "Not being able to cope", text: "Not being able to cope", icon: "emoticon-cry" },
      { value: "Relapsing", text: "Relapsing", icon: "refresh" },
      { value: "Missing out on fun", text: "Missing out on fun", icon: "party-popper" },
      { value: "Facing my problems", text: "Facing my problems", icon: "mirror" },
    ],
  },
  {
    id: "experience",
    question: "How long have you been drinking regularly?",
    description: "This helps us understand your drinking history",
    icon: "calendar-clock",
    selectedOption: "",
    options: [
      { value: "Less than a year", text: "Less than a year", icon: "calendar" },
      { value: "1-3 years", text: "1-3 years", icon: "calendar-range" },
      { value: "3-5 years", text: "3-5 years", icon: "calendar-clock" },
      { value: "5-10 years", text: "5-10 years", icon: "calendar-multiple" },
      { value: "More than 10 years", text: "More than 10 years", icon: "calendar-star" },
    ],
  },
  {
    id: "drinkingFrequency",
    question: "How often do you typically drink?",
    description: "Understanding your current pattern helps us provide better support",
    icon: "chart-line",
    selectedOption: "",
    options: [
      { value: "Daily", text: "Daily", icon: "chart-line" },
      { value: "Several times a week", text: "Several times a week", icon: "chart-bar" },
      { value: "Once a week", text: "Once a week", icon: "calendar-week" },
      { value: "A few times a month", text: "A few times a month", icon: "chart-timeline-variant" },
      { value: "Occasionally", text: "Occasionally", icon: "chart-donut" },
    ],
  },
  {
    id: "drinkingTriggers",
    question: "What usually triggers your drinking?",
    description: "Identifying triggers helps us provide targeted support",
    icon: "lightning-bolt",
    selectedOption: "",
    options: [
      { value: "Stress or anxiety", text: "Stress or anxiety", icon: "lightning-bolt" },
      { value: "Social situations", text: "Social situations", icon: "account-multiple" },
      { value: "Boredom", text: "Boredom", icon: "clock-outline" },
      { value: "Depression or sadness", text: "Depression or sadness", icon: "emoticon-sad" },
      { value: "After work or weekends", text: "After work or weekends", icon: "calendar" },
    ],
  },
  {
    id: "previousAttempts",
    question: "Have you tried to quit drinking before?",
    description: "Previous attempts provide valuable insights for your current journey",
    icon: "refresh",
    selectedOption: "",
    options: [
      { value: "Never tried to quit", text: "Never tried to quit", icon: "numeric-1-circle" },
      { value: "Tried once, didn't work", text: "Tried once, didn't work", icon: "numeric-2-circle" },
      { value: "Tried a few times", text: "Tried a few times", icon: "numeric-3-circle" },
      { value: "Many attempts", text: "Many attempts", icon: "repeat" },
      { value: "Successfully quit for a while", text: "Successfully quit for a while", icon: "trophy" },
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
      const savedOnboardingData = await AsyncStorage.getItem(
        "onboardingAnswers"
      );

      if (savedOnboardingData) {
        const parsed = JSON.parse(savedOnboardingData);
        setOnboardingQuestions((prev) =>
          prev.map((question) => ({
            ...question,
            selectedOption: parsed[question.id] || "",
          }))
        );
      }
    } catch (error) {
      console.error("Error loading onboarding data:", error);
    }
  };

  const saveOnboardingAnswers = async () => {
    try {
      setIsSaving(true);

      // Get existing data first
      const existingDataString = await AsyncStorage.getItem("onboardingAnswers");
      const existingData = existingDataString ? JSON.parse(existingDataString) : {};

      // Update with new answers
      const newAnswers = onboardingQuestions.reduce(
        (acc, question) => {
          if (question.selectedOption) {
            acc[question.id] = question.selectedOption;
          }
          return acc;
        },
        {} as Record<string, string>
      );

      const updatedData = { ...existingData, ...newAnswers };

      await AsyncStorage.setItem(
        "onboardingAnswers",
        JSON.stringify(updatedData)
      );

      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      Alert.alert(
        "✅ Answers Updated",
        "Your recovery journey responses have been saved! This will help us personalize your experience.",
        [{ text: "Great!", onPress: () => router.push("/profile") }]
      );
    } catch (error) {
      console.error("Error saving onboarding data:", error);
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
