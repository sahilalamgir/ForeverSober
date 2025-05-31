import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
  Animated,
  ScrollView,
  TextInput,
  Alert,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/contexts/AuthContext";

const { height, width } = Dimensions.get("window");

interface JournalEntry {
  id: string;
  date: string;
  mood: number;
  cravingLevel: number;
  dayRating: number;
  mainEntry: string;
  gratitude: string[];
  triggers: string[];
  copingStrategies: string[];
  supportUsed: string;
  achievements: string[];
  energy: number;
  sleep: number;
  thoughts: string;
}

const MOODS = [
  { emoji: "😢", label: "Struggling", value: 1, color: "#EF4444" },
  { emoji: "😕", label: "Low", value: 2, color: "#F97316" },
  { emoji: "😐", label: "Okay", value: 3, color: "#EAB308" },
  { emoji: "🙂", label: "Good", value: 4, color: "#22C55E" },
  { emoji: "😊", label: "Great", value: 5, color: "#10B981" },
];

const COMMON_TRIGGERS = [
  "Stress",
  "Boredom",
  "Social pressure",
  "Loneliness",
  "Anger",
  "Sadness",
  "Celebration",
  "Work pressure",
  "Relationship issues",
  "Financial worry",
];

const COPING_STRATEGIES = [
  "Deep breathing",
  "Meditation",
  "Exercise",
  "Called support",
  "Journaling",
  "Listened to music",
  "Took a walk",
  "Read a book",
  "Watched a movie",
  "Cooked",
];

const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(animValue, {
              toValue: 1,
              duration: 18000 + Math.random() * 10000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 80,
              duration: 18000 + Math.random() * 10000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 1,
                duration: 4000,
                useNativeDriver: true,
              }),
              Animated.timing(scale, {
                toValue: 0,
                duration: 4000,
                useNativeDriver: true,
              }),
            ]),
          ]),
          Animated.timing(animValue, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    const timer = setTimeout(startAnimation, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 30, -30],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.4, 0.4, 0],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          transform: [{ translateY }, { translateX }, { scale }],
          opacity,
          left: Math.random() * width,
        },
      ]}
    >
      <LinearGradient
        colors={["rgba(59, 130, 246, 0.6)", "rgba(59, 130, 246, 0.2)"]}
        style={styles.particleGradient}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 18,
    color: "#FFFFFF",
    fontFamily: "RethinkSans",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
  },
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  emergencyButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(239, 68, 68, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.3)",
  },
  calendarButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 120,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 16,
  },
  quickCheckSection: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  moodSelector: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "600",
    marginBottom: 12,
  },
  moodGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  moodButton: {
    flex: 1,
    alignItems: "center",
    padding: 12,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 2,
    borderColor: "transparent",
  },
  moodButtonSelected: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  moodEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    fontWeight: "600",
  },
  cravingSection: {
    marginTop: 8,
  },
  cravingSlider: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  cravingButton: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  cravingNumber: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  journalSection: {
    backgroundColor: "rgba(139, 92, 246, 0.1)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(139, 92, 246, 0.2)",
  },
  mainTextInput: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
    padding: 16,
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "RethinkSans",
    minHeight: 120,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  gratitudeSection: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.2)",
  },
  gratitudeInput: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    padding: 12,
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "RethinkSans",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  saveButton: {
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 24,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  saveButtonGradient: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 16,
    gap: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  statsSection: {
    backgroundColor: "rgba(245, 158, 11, 0.1)",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.2)",
  },
  statsGrid: {
    flexDirection: "row",
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#F59E0B",
    fontWeight: "bold",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emergencyModal: {
    backgroundColor: "#1F2937",
    borderRadius: 20,
    width: "100%",
    maxHeight: "80%",
    overflow: "hidden",
  },
  emergencyHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  emergencyTitle: {
    flex: 1,
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginLeft: 12,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  emergencyContent: {
    padding: 20,
  },
  emergencyText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    lineHeight: 24,
    marginBottom: 20,
  },
  emergencyActions: {
    gap: 12,
    marginBottom: 20,
  },
  emergencyAction: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  emergencyActionText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
  },
  affirmation: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 24,
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 12,
    padding: 16,
  },
  particle: {
    position: "absolute",
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  particleGradient: {
    flex: 1,
    borderRadius: 2,
  },
});

export default function JournalScreen() {
  const { user } = useAuth();
  const [currentEntry, setCurrentEntry] = useState<Partial<JournalEntry>>({
    mood: 3,
    cravingLevel: 1,
    dayRating: 3,
    mainEntry: "",
    gratitude: ["", "", ""],
    triggers: [],
    copingStrategies: [],
    supportUsed: "",
    achievements: [""],
    energy: 3,
    sleep: 3,
    thoughts: "",
  });
  const [pastEntries, setPastEntries] = useState<JournalEntry[]>([]);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showEmergencyMode, setShowEmergencyMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasEntryToday, setHasEntryToday] = useState(false);

  const today = new Date().toDateString();

  useEffect(() => {
    loadTodayEntry();
    loadPastEntries();
  }, []);

  const loadTodayEntry = async () => {
    try {
      const todayEntry = await AsyncStorage.getItem(
        `journal_entry_${user?.id}_${today}`
      );
      if (todayEntry) {
        setCurrentEntry(JSON.parse(todayEntry));
        setHasEntryToday(true);
      }
    } catch (error) {
      console.error("Error loading today's entry:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadPastEntries = async () => {
    try {
      const entries = await AsyncStorage.getItem(`journal_entries_${user?.id}`);
      if (entries) {
        setPastEntries(JSON.parse(entries));
      }
    } catch (error) {
      console.error("Error loading past entries:", error);
    }
  };

  const saveEntry = async () => {
    try {
      const entryId = `${today}_${Date.now()}`;
      const fullEntry: JournalEntry = {
        ...(currentEntry as JournalEntry),
        id: entryId,
        date: today,
      };

      // Save today's entry
      await AsyncStorage.setItem(
        `journal_entry_${user?.id}_${today}`,
        JSON.stringify(fullEntry)
      );

      // Update past entries
      const updatedEntries = pastEntries.filter((e) => e.date !== today);
      updatedEntries.unshift(fullEntry);
      await AsyncStorage.setItem(
        `journal_entries_${user?.id}`,
        JSON.stringify(updatedEntries)
      );

      setPastEntries(updatedEntries);
      setHasEntryToday(true);

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert("Saved", "Your journal entry has been saved successfully!");
    } catch (error) {
      console.error("Error saving entry:", error);
      Alert.alert("Error", "Failed to save your entry. Please try again.");
    }
  };

  const getMoodEmoji = (mood: number) => {
    return MOODS.find((m) => m.value === mood)?.emoji || "😐";
  };

  const getCravingColor = (level: number) => {
    const colors = ["#10B981", "#22C55E", "#EAB308", "#F97316", "#EF4444"];
    return colors[level - 1] || "#EAB308";
  };

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <ThemedText style={styles.loadingText}>
              Loading your journal...
            </ThemedText>
          </View>
        </SafeAreaView>
      </ThemedView>
    );
  }

  return (
    <LinearGradient colors={["#000000", "#1a1a2e"]} style={styles.container}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        {/* Floating particles */}
        {Array.from({ length: 6 }, (_, i) => (
          <FloatingParticle key={i} delay={i * 3000} />
        ))}

        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <ThemedText style={styles.headerTitle}>Recovery Journal</ThemedText>
            <ThemedText style={styles.headerSubtitle}>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </ThemedText>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.emergencyButton}
              onPress={() => setShowEmergencyMode(true)}
            >
              <MaterialCommunityIcons
                name="help-circle"
                size={24}
                color="#EF4444"
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.calendarButton}
              onPress={() => setShowCalendar(true)}
            >
              <MaterialCommunityIcons
                name="calendar"
                size={24}
                color="#3B82F6"
              />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Mood & Craving Quick Check */}
          <View style={styles.quickCheckSection}>
            <ThemedText style={styles.sectionTitle}>
              How are you feeling?
            </ThemedText>

            <View style={styles.moodSelector}>
              <ThemedText style={styles.inputLabel}>Mood Today</ThemedText>
              <View style={styles.moodGrid}>
                {MOODS.map((mood) => (
                  <TouchableOpacity
                    key={mood.value}
                    style={[
                      styles.moodButton,
                      currentEntry.mood === mood.value &&
                        styles.moodButtonSelected,
                      { borderColor: mood.color },
                    ]}
                    onPress={() => {
                      setCurrentEntry({ ...currentEntry, mood: mood.value });
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                  >
                    <ThemedText style={styles.moodEmoji}>
                      {mood.emoji}
                    </ThemedText>
                    <ThemedText
                      style={[styles.moodLabel, { color: mood.color }]}
                    >
                      {mood.label}
                    </ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.cravingSection}>
              <ThemedText style={styles.inputLabel}>
                Craving Level (1-5)
              </ThemedText>
              <View style={styles.cravingSlider}>
                {[1, 2, 3, 4, 5].map((level) => (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.cravingButton,
                      {
                        backgroundColor:
                          currentEntry.cravingLevel === level
                            ? getCravingColor(level)
                            : "rgba(255,255,255,0.1)",
                      },
                    ]}
                    onPress={() => {
                      setCurrentEntry({ ...currentEntry, cravingLevel: level });
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                  >
                    <ThemedText style={styles.cravingNumber}>
                      {level}
                    </ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          {/* Main Journal Entry */}
          <View style={styles.journalSection}>
            <ThemedText style={styles.sectionTitle}>
              Today's Reflection
            </ThemedText>
            <TextInput
              style={styles.mainTextInput}
              placeholder="How was your day? What happened? How did you handle challenges?"
              placeholderTextColor="#6B7280"
              multiline
              value={currentEntry.mainEntry}
              onChangeText={(text) =>
                setCurrentEntry({ ...currentEntry, mainEntry: text })
              }
            />
          </View>

          {/* Gratitude Section */}
          <View style={styles.gratitudeSection}>
            <ThemedText style={styles.sectionTitle}>
              Three Things I'm Grateful For
            </ThemedText>
            {currentEntry.gratitude?.map((item, index) => (
              <TextInput
                key={index}
                style={styles.gratitudeInput}
                placeholder={`Gratitude ${index + 1}...`}
                placeholderTextColor="#6B7280"
                value={item}
                onChangeText={(text) => {
                  const newGratitude = [
                    ...(currentEntry.gratitude || ["", "", ""]),
                  ];
                  newGratitude[index] = text;
                  setCurrentEntry({ ...currentEntry, gratitude: newGratitude });
                }}
              />
            ))}
          </View>

          {/* Save Button */}
          <TouchableOpacity style={styles.saveButton} onPress={saveEntry}>
            <LinearGradient
              colors={["#3B82F6", "#1E40AF"]}
              style={styles.saveButtonGradient}
            >
              <MaterialCommunityIcons
                name="content-save"
                size={20}
                color="#FFFFFF"
              />
              <ThemedText style={styles.saveButtonText}>
                {hasEntryToday ? "Update Entry" : "Save Entry"}
              </ThemedText>
            </LinearGradient>
          </TouchableOpacity>

          {/* Quick Stats */}
          {pastEntries.length > 0 && (
            <View style={styles.statsSection}>
              <ThemedText style={styles.sectionTitle}>Your Progress</ThemedText>
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <ThemedText style={styles.statNumber}>
                    {pastEntries.length}
                  </ThemedText>
                  <ThemedText style={styles.statLabel}>
                    Days Journaled
                  </ThemedText>
                </View>
                <View style={styles.statCard}>
                  <ThemedText style={styles.statNumber}>
                    {Math.round(
                      pastEntries.reduce((sum, entry) => sum + entry.mood, 0) /
                        pastEntries.length
                    )}
                  </ThemedText>
                  <ThemedText style={styles.statLabel}>Avg Mood</ThemedText>
                </View>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Emergency Support Modal */}
        <Modal visible={showEmergencyMode} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.emergencyModal}>
              <View style={styles.emergencyHeader}>
                <MaterialCommunityIcons
                  name="heart"
                  size={32}
                  color="#EF4444"
                />
                <ThemedText style={styles.emergencyTitle}>
                  You're Not Alone
                </ThemedText>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowEmergencyMode(false)}
                >
                  <MaterialCommunityIcons
                    name="close"
                    size={24}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.emergencyContent}>
                <ThemedText style={styles.emergencyText}>
                  Having a tough moment? That's okay. Here are some quick
                  strategies:
                </ThemedText>

                <View style={styles.emergencyActions}>
                  <TouchableOpacity style={styles.emergencyAction}>
                    <MaterialCommunityIcons
                      name="phone"
                      size={20}
                      color="#22C55E"
                    />
                    <ThemedText style={styles.emergencyActionText}>
                      Call Support Line
                    </ThemedText>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.emergencyAction}>
                    <MaterialCommunityIcons
                      name="meditation"
                      size={20}
                      color="#3B82F6"
                    />
                    <ThemedText style={styles.emergencyActionText}>
                      5-Minute Breathing
                    </ThemedText>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.emergencyAction}>
                    <MaterialCommunityIcons
                      name="walk"
                      size={20}
                      color="#10B981"
                    />
                    <ThemedText style={styles.emergencyActionText}>
                      Take a Walk
                    </ThemedText>
                  </TouchableOpacity>
                </View>

                <ThemedText style={styles.affirmation}>
                  "This feeling will pass. I am stronger than my cravings. I
                  choose recovery."
                </ThemedText>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}
