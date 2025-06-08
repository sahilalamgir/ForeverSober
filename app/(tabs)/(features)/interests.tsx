import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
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

interface Interest {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  enabled: boolean;
}

interface RecoveryPreference {
  id: string;
  title: string;
  description: string;
  icon: string;
  value: string;
  options: string[];
}

const INTERESTS: Interest[] = [
  // Physical Wellness
  {
    id: "exercise",
    title: "Exercise & Fitness",
    description: "Workouts, running, strength training",
    icon: "dumbbell",
    category: "Physical Wellness",
    enabled: false,
  },
  {
    id: "yoga",
    title: "Yoga & Meditation",
    description: "Mindfulness, stretching, breathing exercises",
    icon: "meditation",
    category: "Physical Wellness",
    enabled: false,
  },
  {
    id: "sports",
    title: "Sports & Recreation",
    description: "Team sports, individual activities",
    icon: "soccer",
    category: "Physical Wellness",
    enabled: false,
  },
  {
    id: "nutrition",
    title: "Healthy Cooking",
    description: "Meal prep, nutrition, healthy recipes",
    icon: "food-apple",
    category: "Physical Wellness",
    enabled: false,
  },

  // Creative Arts
  {
    id: "music",
    title: "Music",
    description: "Playing instruments, listening, composing",
    icon: "music",
    category: "Creative Arts",
    enabled: false,
  },
  {
    id: "art",
    title: "Visual Arts",
    description: "Drawing, painting, crafting",
    icon: "palette",
    category: "Creative Arts",
    enabled: false,
  },
  {
    id: "writing",
    title: "Writing",
    description: "Journaling, poetry, storytelling",
    icon: "pencil",
    category: "Creative Arts",
    enabled: false,
  },
  {
    id: "photography",
    title: "Photography",
    description: "Digital art, photo editing, capturing moments",
    icon: "camera",
    category: "Creative Arts",
    enabled: false,
  },

  // Learning & Growth
  {
    id: "reading",
    title: "Reading",
    description: "Books, articles, educational content",
    icon: "book-open",
    category: "Learning & Growth",
    enabled: false,
  },
  {
    id: "languages",
    title: "Language Learning",
    description: "New languages, communication skills",
    icon: "translate",
    category: "Learning & Growth",
    enabled: false,
  },
  {
    id: "skills",
    title: "Skill Development",
    description: "Professional skills, hobbies, certifications",
    icon: "school",
    category: "Learning & Growth",
    enabled: false,
  },
  {
    id: "technology",
    title: "Technology",
    description: "Coding, apps, digital tools",
    icon: "laptop",
    category: "Learning & Growth",
    enabled: false,
  },

  // Social & Community
  {
    id: "volunteering",
    title: "Volunteering",
    description: "Community service, helping others",
    icon: "hand-heart",
    category: "Social & Community",
    enabled: false,
  },
  {
    id: "socializing",
    title: "Social Activities",
    description: "Meeting friends, group activities",
    icon: "account-group",
    category: "Social & Community",
    enabled: false,
  },
  {
    id: "networking",
    title: "Professional Networking",
    description: "Career development, professional connections",
    icon: "briefcase",
    category: "Social & Community",
    enabled: false,
  },

  // Nature & Adventure
  {
    id: "gardening",
    title: "Gardening",
    description: "Plants, outdoor spaces, growing things",
    icon: "flower",
    category: "Nature & Adventure",
    enabled: false,
  },
  {
    id: "hiking",
    title: "Hiking & Nature",
    description: "Outdoor exploration, nature walks",
    icon: "pine-tree",
    category: "Nature & Adventure",
    enabled: false,
  },
  {
    id: "travel",
    title: "Travel & Exploration",
    description: "New places, cultural experiences",
    icon: "airplane",
    category: "Nature & Adventure",
    enabled: false,
  },

  // Wellness & Self-Care
  {
    id: "mindfulness",
    title: "Mindfulness",
    description: "Mental health, relaxation, self-awareness",
    icon: "brain",
    category: "Wellness & Self-Care",
    enabled: false,
  },
  {
    id: "spirituality",
    title: "Spirituality",
    description: "Personal growth, meditation, reflection",
    icon: "star-circle",
    category: "Wellness & Self-Care",
    enabled: false,
  },
  {
    id: "selfcare",
    title: "Self-Care Routines",
    description: "Personal wellness, healthy habits",
    icon: "heart",
    category: "Wellness & Self-Care",
    enabled: false,
  },
];

const RECOVERY_PREFERENCES: RecoveryPreference[] = [
  {
    id: "task_difficulty",
    title: "Task Difficulty Level",
    description: "How challenging should your daily tasks be?",
    icon: "target",
    value: "moderate",
    options: ["easy", "moderate", "challenging", "mixed"],
  },
  {
    id: "task_count",
    title: "Daily Task Count",
    description: "How many tasks would you like per day?",
    icon: "numeric",
    value: "7",
    options: ["3", "5", "7", "10"],
  },
  {
    id: "focus_area",
    title: "Primary Focus",
    description: "What should your tasks primarily focus on?",
    icon: "bullseye",
    value: "balanced",
    options: [
      "physical_health",
      "mental_wellness",
      "social_connection",
      "skill_building",
      "balanced",
    ],
  },
  {
    id: "motivation_style",
    title: "Motivation Style",
    description: "What type of motivation works best for you?",
    icon: "lightning-bolt",
    value: "encouraging",
    options: ["gentle", "encouraging", "challenging", "achievement_focused"],
  },
];

export default function InterestsScreen() {
  const router = useRouter();
  const [interests, setInterests] = useState<Interest[]>(INTERESTS);
  const [preferences, setPreferences] =
    useState<RecoveryPreference[]>(RECOVERY_PREFERENCES);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadUserInterests();
  }, []);

  const loadUserInterests = async () => {
    try {
      const savedInterests = await AsyncStorage.getItem("userInterests");
      const savedPreferences = await AsyncStorage.getItem(
        "recoveryPreferences"
      );

      if (savedInterests) {
        const parsed = JSON.parse(savedInterests);
        setInterests((prev) =>
          prev.map((interest) => ({
            ...interest,
            enabled: parsed[interest.id] || false,
          }))
        );
      }

      if (savedPreferences) {
        const parsed = JSON.parse(savedPreferences);
        setPreferences((prev) =>
          prev.map((pref) => ({
            ...pref,
            value: parsed[pref.id] || pref.value,
          }))
        );
      }
    } catch (error) {
      console.error("Error loading user interests:", error);
    }
  };

  const saveUserInterests = async () => {
    try {
      setIsSaving(true);

      const interestsData = interests.reduce((acc, interest) => {
        acc[interest.id] = interest.enabled;
        return acc;
      }, {} as Record<string, boolean>);

      const preferencesData = preferences.reduce((acc, pref) => {
        acc[pref.id] = pref.value;
        return acc;
      }, {} as Record<string, string>);

      await AsyncStorage.setItem(
        "userInterests",
        JSON.stringify(interestsData)
      );
      await AsyncStorage.setItem(
        "recoveryPreferences",
        JSON.stringify(preferencesData)
      );

      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      Alert.alert(
        "✅ Interests Updated",
        "Your interests have been saved! Your daily tasks will be personalized based on these preferences.",
        [{ text: "Great!", onPress: () => router.push("/profile") }]
      );
    } catch (error) {
      console.error("Error saving interests:", error);
      Alert.alert("Error", "Failed to save your interests. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const toggleInterest = async (interestId: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    setInterests((prev) =>
      prev.map((interest) =>
        interest.id === interestId
          ? { ...interest, enabled: !interest.enabled }
          : interest
      )
    );
  };

  const updatePreference = async (prefId: string, value: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    setPreferences((prev) =>
      prev.map((pref) => (pref.id === prefId ? { ...pref, value } : pref))
    );
  };

  const groupedInterests = interests.reduce((acc, interest) => {
    if (!acc[interest.category]) {
      acc[interest.category] = [];
    }
    acc[interest.category].push(interest);
    return acc;
  }, {} as Record<string, Interest[]>);

  const selectedCount = interests.filter((i) => i.enabled).length;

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
            <ThemedText style={styles.headerTitle}>Manage Interests</ThemedText>
            <ThemedText style={styles.headerSubtitle}>
              {selectedCount} interests selected
            </ThemedText>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Intro Card */}
          <View style={styles.introCard}>
            <LinearGradient
              colors={["rgba(59, 130, 246, 0.15)", "rgba(59, 130, 246, 0.08)"]}
              style={styles.introGradient}
            >
              <View style={styles.introIcon}>
                <MaterialCommunityIcons
                  name="brain"
                  size={24}
                  color="#3B82F6"
                />
              </View>
              <ThemedText style={styles.introTitle}>
                Personalized Daily Tasks
              </ThemedText>
              <ThemedText style={styles.introDescription}>
                Select your interests and we'll use AI to generate personalized
                daily tasks that align with your recovery goals and keep you
                engaged in healthy activities.
              </ThemedText>
            </LinearGradient>
          </View>

          {/* Recovery Preferences */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>
              Recovery Preferences
            </ThemedText>

            {preferences.map((pref) => (
              <View key={pref.id} style={styles.preferenceCard}>
                <LinearGradient
                  colors={[
                    "rgba(255, 255, 255, 0.08)",
                    "rgba(255, 255, 255, 0.04)",
                  ]}
                  style={styles.preferenceGradient}
                >
                  <View style={styles.preferenceHeader}>
                    <View style={styles.preferenceIconContainer}>
                      <MaterialCommunityIcons
                        name={pref.icon as any}
                        size={20}
                        color="#3B82F6"
                      />
                    </View>
                    <View style={styles.preferenceTextContainer}>
                      <ThemedText style={styles.preferenceTitle}>
                        {pref.title}
                      </ThemedText>
                      <ThemedText style={styles.preferenceDescription}>
                        {pref.description}
                      </ThemedText>
                    </View>
                  </View>

                  <View style={styles.preferenceOptions}>
                    {pref.options.map((option) => (
                      <TouchableOpacity
                        key={option}
                        style={[
                          styles.preferenceOption,
                          pref.value === option &&
                            styles.preferenceOptionSelected,
                        ]}
                        onPress={() => updatePreference(pref.id, option)}
                        activeOpacity={0.8}
                      >
                        <ThemedText
                          style={[
                            styles.preferenceOptionText,
                            pref.value === option &&
                              styles.preferenceOptionTextSelected,
                          ]}
                        >
                          {option
                            .replace(/_/g, " ")
                            .replace(/\b\w/g, (l) => l.toUpperCase())}
                        </ThemedText>
                      </TouchableOpacity>
                    ))}
                  </View>
                </LinearGradient>
              </View>
            ))}
          </View>

          {/* Interest Categories */}
          {Object.entries(groupedInterests).map(
            ([category, categoryInterests]) => (
              <View key={category} style={styles.section}>
                <ThemedText style={styles.sectionTitle}>{category}</ThemedText>

                {categoryInterests.map((interest) => (
                  <TouchableOpacity
                    key={interest.id}
                    style={[
                      styles.interestCard,
                      interest.enabled && styles.interestCardSelected,
                    ]}
                    onPress={() => toggleInterest(interest.id)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={
                        interest.enabled
                          ? [
                              "rgba(59, 130, 246, 0.25)",
                              "rgba(59, 130, 246, 0.15)",
                            ]
                          : [
                              "rgba(255, 255, 255, 0.08)",
                              "rgba(255, 255, 255, 0.04)",
                            ]
                      }
                      style={styles.interestGradient}
                    >
                      <View style={styles.interestContent}>
                        <View style={styles.interestLeft}>
                          <View
                            style={[
                              styles.interestIconContainer,
                              interest.enabled &&
                                styles.interestIconContainerSelected,
                            ]}
                          >
                            <MaterialCommunityIcons
                              name={interest.icon as any}
                              size={20}
                              color={interest.enabled ? "#FFFFFF" : "#3B82F6"}
                            />
                          </View>
                          <View style={styles.interestTextContainer}>
                            <ThemedText
                              style={[
                                styles.interestTitle,
                                interest.enabled &&
                                  styles.interestTitleSelected,
                              ]}
                            >
                              {interest.title}
                            </ThemedText>
                            <ThemedText
                              style={[
                                styles.interestDescription,
                                interest.enabled &&
                                  styles.interestDescriptionSelected,
                              ]}
                            >
                              {interest.description}
                            </ThemedText>
                          </View>
                        </View>

                        <Switch
                          value={interest.enabled}
                          onValueChange={() => toggleInterest(interest.id)}
                          trackColor={{
                            false: "rgba(156, 163, 175, 0.3)",
                            true: "#3B82F6",
                          }}
                          thumbColor={interest.enabled ? "#FFFFFF" : "#9CA3AF"}
                          ios_backgroundColor="rgba(156, 163, 175, 0.3)"
                        />
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            )
          )}

          {/* Save Button */}
          <View style={styles.saveContainer}>
            <TouchableOpacity
              style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
              onPress={saveUserInterests}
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
                  {isSaving ? "Saving..." : "Save Interests"}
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
  introCard: {
    marginBottom: 32,
    borderRadius: 20,
    overflow: "hidden",
  },
  introGradient: {
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
    borderRadius: 20,
    alignItems: "center",
  },
  introIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  introTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  introDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    lineHeight: 20,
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
  preferenceCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  preferenceGradient: {
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 16,
  },
  preferenceHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  preferenceIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  preferenceTextContainer: {
    flex: 1,
  },
  preferenceTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 4,
  },
  preferenceDescription: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    lineHeight: 18,
  },
  preferenceOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  preferenceOption: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  preferenceOptionSelected: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
  },
  preferenceOptionText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  preferenceOptionTextSelected: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  interestCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
  },
  interestCardSelected: {
    transform: [{ scale: 1.01 }],
  },
  interestGradient: {
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 16,
  },
  interestContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  interestLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  interestIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  interestIconContainerSelected: {
    backgroundColor: "#3B82F6",
  },
  interestTextContainer: {
    flex: 1,
  },
  interestTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 2,
  },
  interestTitleSelected: {
    color: "#FFFFFF",
  },
  interestDescription: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    lineHeight: 18,
  },
  interestDescriptionSelected: {
    color: "rgba(255, 255, 255, 0.8)",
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
