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
  { emoji: "😊", label: "Great", value: 5, color: "#10B981" },
  { emoji: "🙂", label: "Good", value: 4, color: "#22C55E" },
  { emoji: "😐", label: "Okay", value: 3, color: "#EAB308" },
  { emoji: "😕", label: "Low", value: 2, color: "#F97316" },
  { emoji: "😢", label: "Struggling", value: 1, color: "#EF4444" },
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

interface CalendarEntry {
  date: string;
  mood: number;
  hasEntry: boolean;
}

const CalendarView = ({
  visible,
  onClose,
  pastEntries,
  onDateSelect,
}: {
  visible: boolean;
  onClose: () => void;
  pastEntries: JournalEntry[];
  onDateSelect: (date: string) => void;
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [showEntryModal, setShowEntryModal] = useState(false);

  const today = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const entryMap = new Map(pastEntries.map((entry) => [entry.date, entry]));

  const navigateMonth = (direction: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const handleDatePress = (day: number) => {
    const selectedDate = new Date(currentYear, currentMonth, day);
    const dateString = selectedDate.toDateString();

    // Don't allow future dates
    if (selectedDate > today) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const entry = entryMap.get(dateString);
    if (entry) {
      setSelectedEntry(entry);
      setShowEntryModal(true);
    } else {
      // If no entry for that day, navigate to create one
      onDateSelect(dateString);
      onClose();
    }
  };

  const renderCalendarDays = () => {
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<View key={`empty-${i}`} style={styles.calendarDay} />);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const dateString = date.toDateString();
      const entry = entryMap.get(dateString);
      const isToday = date.toDateString() === today.toDateString();
      const isFuture = date > today;
      const hasEntry = !!entry;

      days.push(
        <TouchableOpacity
          key={day}
          style={[
            styles.calendarDay,
            styles.calendarDayButton,
            isToday && styles.calendarDayToday,
            hasEntry && styles.calendarDayWithEntry,
            isFuture && styles.calendarDayFuture,
          ]}
          onPress={() => handleDatePress(day)}
          disabled={isFuture}
          activeOpacity={isFuture ? 1 : 0.7}
        >
          <ThemedText
            style={[
              styles.calendarDayText,
              isToday && styles.calendarDayTodayText,
              hasEntry && styles.calendarDayWithEntryText,
              isFuture && styles.calendarDayFutureText,
            ]}
          >
            {day}
          </ThemedText>
          {hasEntry && (
            <View
              style={[
                styles.calendarEntryIndicator,
                {
                  backgroundColor:
                    MOODS.find((m) => m.value === entry.mood)?.color ||
                    "#3B82F6",
                },
              ]}
            />
          )}
        </TouchableOpacity>
      );
    }

    return days;
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.calendarModal}>
          <View style={styles.calendarHeader}>
            <View style={styles.calendarNavContainer}>
              <TouchableOpacity
                style={styles.calendarNavButton}
                onPress={() => navigateMonth(-1)}
              >
                <MaterialCommunityIcons
                  name="chevron-left"
                  size={24}
                  color="#3B82F6"
                />
              </TouchableOpacity>

              <ThemedText style={styles.calendarTitle}>
                {monthNames[currentMonth]} {currentYear}
              </ThemedText>

              <TouchableOpacity
                style={styles.calendarNavButton}
                onPress={() => navigateMonth(1)}
              >
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={24}
                  color="#3B82F6"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.calendarCloseButton}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                onClose();
              }}
            >
              <MaterialCommunityIcons name="close" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.calendarWeekdays}>
            {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
              <View key={index} style={styles.calendarWeekday}>
                <ThemedText style={styles.calendarWeekdayText}>
                  {day}
                </ThemedText>
              </View>
            ))}
          </View>

          <View style={styles.calendarGrid}>{renderCalendarDays()}</View>

          <View style={styles.calendarLegend}>
            <View style={styles.legendItem}>
              <View
                style={[styles.legendDot, { backgroundColor: "#3B82F6" }]}
              />
              <ThemedText style={styles.legendText}>Has Entry</ThemedText>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[styles.legendDot, { backgroundColor: "#10B981" }]}
              />
              <ThemedText style={styles.legendText}>Good Mood</ThemedText>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[styles.legendDot, { backgroundColor: "#EF4444" }]}
              />
              <ThemedText style={styles.legendText}>Difficult Day</ThemedText>
            </View>
          </View>
        </View>
      </View>

      {/* Entry Details Modal */}
      <Modal visible={showEntryModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.entryModal}>
            {selectedEntry && (
              <>
                <SafeAreaView style={styles.entryModalSafeArea} edges={["top"]}>
                  <View style={styles.entryModalHeader}>
                    <ThemedText style={styles.entryModalTitle}>
                      {new Date(selectedEntry.date).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        }
                      )}
                    </ThemedText>
                    <TouchableOpacity
                      style={styles.closeButton}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        setShowEntryModal(false);
                      }}
                    >
                      <MaterialCommunityIcons
                        name="close"
                        size={24}
                        color="#FFFFFF"
                      />
                    </TouchableOpacity>
                  </View>
                </SafeAreaView>

                <ScrollView style={styles.entryModalContent}>
                  <View style={styles.entryModalSection}>
                    <ThemedText style={styles.entryModalSectionTitle}>
                      Mood & Cravings
                    </ThemedText>
                    <View style={styles.entryModalMoodCravingRow}>
                      <View style={styles.entryModalMoodContainer}>
                        <ThemedText style={styles.entryModalLabel}>
                          Mood:
                        </ThemedText>
                        <View style={styles.entryModalMoodValue}>
                          <ThemedText style={styles.entryModalMoodEmoji}>
                            {
                              MOODS.find((m) => m.value === selectedEntry.mood)
                                ?.emoji
                            }
                          </ThemedText>
                          <ThemedText style={styles.entryModalMoodText}>
                            {
                              MOODS.find((m) => m.value === selectedEntry.mood)
                                ?.label
                            }
                          </ThemedText>
                        </View>
                      </View>

                      <View style={styles.entryModalCravingContainer}>
                        <ThemedText style={styles.entryModalLabel}>
                          Craving:
                        </ThemedText>
                        <ThemedText style={styles.entryModalCravingValue}>
                          {selectedEntry.cravingLevel}/5
                        </ThemedText>
                      </View>
                    </View>
                  </View>

                  {selectedEntry.mainEntry && (
                    <View style={styles.entryModalSection}>
                      <ThemedText style={styles.entryModalSectionTitle}>
                        Reflection
                      </ThemedText>
                      <ThemedText style={styles.entryModalText}>
                        {selectedEntry.mainEntry}
                      </ThemedText>
                    </View>
                  )}

                  {selectedEntry.gratitude &&
                    selectedEntry.gratitude.some((g) => g.trim()) && (
                      <View style={styles.entryModalSection}>
                        <ThemedText style={styles.entryModalSectionTitle}>
                          Gratitude
                        </ThemedText>
                        {selectedEntry.gratitude
                          .filter((g) => g.trim())
                          .map((gratitude, index) => (
                            <ThemedText
                              key={index}
                              style={styles.entryModalText}
                            >
                              • {gratitude}
                            </ThemedText>
                          ))}
                      </View>
                    )}
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>
    </Modal>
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
    paddingTop: 24,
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
    justifyContent: "flex-start",
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 2,
    borderColor: "transparent",
    minHeight: 100,
  },
  moodButtonSelected: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 4,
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
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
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
    fontWeight: "bold",
    color: "#3B82F6",
    fontFamily: "Geologica",
  },
  statLabel: {
    fontSize: 12,
    color: "#9CA3AF",
    fontFamily: "RethinkSans",
    textAlign: "center",
    marginTop: 4,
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
  calendarModal: {
    backgroundColor: "#1F2937",
    borderRadius: 20,
    width: "100%",
    maxHeight: "80%",
    overflow: "hidden",
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  calendarNavContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  calendarNavButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  calendarTitle: {
    flex: 1,
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginHorizontal: 12,
  },
  calendarWeekdays: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  calendarWeekday: {
    flex: 1,
    alignItems: "center",
  },
  calendarWeekdayText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#9CA3AF",
    fontWeight: "bold",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 20,
  },
  calendarDay: {
    width: "14.28%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  calendarDayButton: {
    borderRadius: 8,
    margin: 2,
  },
  calendarDayText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
  },
  calendarDayToday: {
    backgroundColor: "rgba(59, 130, 246, 0.3)",
    borderRadius: 8,
  },
  calendarDayTodayText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  calendarDayWithEntry: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
  },
  calendarDayWithEntryText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  calendarDayFuture: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  calendarDayFutureText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#9CA3AF",
  },
  calendarEntryIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    position: "absolute",
    bottom: 4,
    right: 4,
  },
  calendarLegend: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
  },
  entryModal: {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  entryModalSafeArea: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
  },
  entryModalHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  entryModalTitle: {
    flex: 1,
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  entryModalContent: {
    padding: 20,
  },
  entryModalSection: {
    marginBottom: 20,
  },
  entryModalSectionTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 8,
  },
  entryModalMoodCravingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  entryModalMoodContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  entryModalMoodValue: {
    flexDirection: "row",
    alignItems: "center",
  },
  entryModalMoodEmoji: {
    fontSize: 28,
  },
  entryModalMoodText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  entryModalCravingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  entryModalCravingValue: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  entryModalLabel: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
  },
  entryModalText: {
    fontSize: 14,
    color: "#9CA3AF",
    fontFamily: "RethinkSans",
    lineHeight: 20,
  },
  gradient: {
    flex: 1,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  journalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  placeholderButton: {
    width: 24,
    height: 24,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  journalContainer: {
    flex: 1,
  },
  section: {
    marginBottom: 32,
  },
  moodContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  emojiContainer: {
    alignItems: "center",
    position: "relative",
    marginBottom: 8,
  },
  emojiNumber: {
    position: "absolute",
    bottom: -6,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  emojiNumberText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
    fontFamily: "Geologica",
  },
  moodLabel: {
    fontSize: 12,
    color: "#9CA3AF",
    fontFamily: "RethinkSans",
    textAlign: "center",
    lineHeight: 14,
  },
  moodLabelSelected: {
    color: "#3B82F6",
    fontWeight: "600",
  },
  calendarCloseButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  dateText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 4,
  },
  cravingContainer: {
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
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  cravingNumber: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  moodButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 2,
    borderColor: "transparent",
    minHeight: 100,
  },
  moodButtonSelected: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 4,
  },
  cravingSection: {
    marginTop: 8,
  },
  emojiContainer: {
    alignItems: "center",
    position: "relative",
    marginBottom: 8,
  },
  emojiNumber: {
    position: "absolute",
    bottom: -6,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  emojiNumberText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
    fontFamily: "Geologica",
  },
  moodLabel: {
    fontSize: 12,
    color: "#9CA3AF",
    fontFamily: "RethinkSans",
    textAlign: "center",
    lineHeight: 14,
  },
});

export default function JournalScreen() {
  const [mood, setMood] = useState(3);
  const [cravingLevel, setCravingLevel] = useState(0);
  const [dayRating, setDayRating] = useState(3);
  const [mainEntry, setMainEntry] = useState("");
  const [gratitude, setGratitude] = useState(["", "", ""]);
  const [triggers, setTriggers] = useState<string[]>([]);
  const [copingStrategies, setCopingStrategies] = useState<string[]>([]);
  const [supportUsed, setSupportUsed] = useState("");
  const [achievements, setAchievements] = useState<string[]>([]);
  const [energy, setEnergy] = useState(3);
  const [sleep, setSleep] = useState(3);
  const [thoughts, setThoughts] = useState("");
  const [showCalendar, setShowCalendar] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [pastEntries, setPastEntries] = useState<JournalEntry[]>([]);
  const [stats, setStats] = useState({
    totalEntries: 0,
    averageMood: 0,
    averageCraving: 0,
  });

  const { user } = useAuth();

  useEffect(() => {
    loadTodayEntry();
    loadPastEntries();
    calculateStats();
  }, []);

  const calculateStats = async () => {
    try {
      const userId = user?.id || "guest";
      const stored = await AsyncStorage.getItem(`journal_entries_${userId}`);
      if (stored) {
        const entries: JournalEntry[] = JSON.parse(stored);
        const totalEntries = entries.length;
        const averageMood =
          totalEntries > 0
            ? entries.reduce((sum, entry) => sum + entry.mood, 0) / totalEntries
            : 0;
        const averageCraving =
          totalEntries > 0
            ? entries.reduce((sum, entry) => sum + entry.cravingLevel, 0) /
              totalEntries
            : 0;

        setStats({
          totalEntries,
          averageMood: Math.round(averageMood * 10) / 10,
          averageCraving: Math.round(averageCraving * 10) / 10,
        });
      }
    } catch (error) {
      console.error("Error calculating stats:", error);
    }
  };

  const loadTodayEntry = async () => {
    try {
      const todayEntry = await AsyncStorage.getItem(
        `journal_entry_${user?.id}_${new Date().toDateString()}`
      );
      if (todayEntry) {
        const entry = JSON.parse(todayEntry);
        setMood(entry.mood);
        setCravingLevel(entry.cravingLevel);
        setDayRating(entry.dayRating);
        setMainEntry(entry.mainEntry);
        setGratitude(entry.gratitude);
        setTriggers(entry.triggers);
        setCopingStrategies(entry.copingStrategies);
        setSupportUsed(entry.supportUsed);
        setAchievements(entry.achievements);
        setEnergy(entry.energy);
        setSleep(entry.sleep);
        setThoughts(entry.thoughts);
      }
    } catch (error) {
      console.error("Error loading today's entry:", error);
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
      const entryId = `${new Date().toDateString()}_${Date.now()}`;
      const fullEntry: JournalEntry = {
        id: entryId,
        date: new Date().toDateString(),
        mood,
        cravingLevel,
        dayRating,
        mainEntry,
        gratitude,
        triggers,
        copingStrategies,
        supportUsed,
        achievements,
        energy,
        sleep,
        thoughts,
      };

      // Save today's entry
      await AsyncStorage.setItem(
        `journal_entry_${user?.id}_${new Date().toDateString()}`,
        JSON.stringify(fullEntry)
      );

      // Update past entries
      const updatedEntries = pastEntries.filter(
        (e) => e.date !== new Date().toDateString()
      );
      updatedEntries.unshift(fullEntry);
      await AsyncStorage.setItem(
        `journal_entries_${user?.id}`,
        JSON.stringify(updatedEntries)
      );

      setPastEntries(updatedEntries);
      calculateStats(); // Recalculate stats after saving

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
    return colors[level] || "#EAB308";
  };

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#0f172a", "#1e293b", "#334155"]}
        style={styles.gradient}
      >
        {/* Floating particles */}
        {Array.from({ length: 8 }, (_, index) => (
          <FloatingParticle key={index} delay={index * 2000} />
        ))}

        <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <TouchableOpacity
                style={styles.emergencyButton}
                onPress={() => setShowEmergency(true)}
              >
                <MaterialCommunityIcons
                  name="help-circle"
                  size={24}
                  color="#EF4444"
                />
              </TouchableOpacity>

              <View style={styles.headerCenter}>
                <ThemedText type="title" style={styles.journalTitle}>
                  Journal
                </ThemedText>
                <ThemedText style={styles.dateText}>
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </ThemedText>
              </View>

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
            style={styles.journalContainer}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Mood Selection */}
            <View style={styles.section}>
              <ThemedText style={styles.sectionTitle}>
                How are you feeling today?
              </ThemedText>
              <View style={styles.moodContainer}>
                {MOODS.map((moodOption, index) => (
                  <TouchableOpacity
                    key={moodOption.value}
                    style={[
                      styles.moodButton,
                      mood === moodOption.value && {
                        borderColor: moodOption.color,
                        backgroundColor: `${moodOption.color}20`,
                      },
                    ]}
                    onPress={() => {
                      setMood(moodOption.value);
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                  >
                    <View style={styles.emojiContainer}>
                      <ThemedText style={styles.moodEmoji}>
                        {moodOption.emoji}
                      </ThemedText>
                      <View
                        style={[
                          styles.emojiNumber,
                          { backgroundColor: moodOption.color },
                        ]}
                      >
                        <ThemedText style={styles.emojiNumberText}>
                          {index + 1}
                        </ThemedText>
                      </View>
                    </View>
                    <ThemedText
                      style={[
                        styles.moodLabel,
                        mood === moodOption.value && {
                          color: moodOption.color,
                          fontWeight: "600",
                        },
                      ]}
                    >
                      {moodOption.label}
                    </ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Craving Level Section */}
            <View style={styles.section}>
              <ThemedText style={styles.sectionTitle}>
                Craving Level (0-5)
              </ThemedText>
              <View style={styles.cravingContainer}>
                {[0, 1, 2, 3, 4, 5].map((level) => (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.cravingButton,
                      {
                        backgroundColor:
                          cravingLevel === level
                            ? getCravingColor(level)
                            : "rgba(255, 255, 255, 0.1)",
                      },
                    ]}
                    onPress={() => {
                      setCravingLevel(level);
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
                value={mainEntry}
                onChangeText={(text) => setMainEntry(text)}
              />
            </View>

            {/* Gratitude Section */}
            <View style={styles.gratitudeSection}>
              <ThemedText style={styles.sectionTitle}>
                Three Things I'm Grateful For
              </ThemedText>
              {gratitude.map((item, index) => (
                <TextInput
                  key={index}
                  style={styles.gratitudeInput}
                  placeholder={`Gratitude ${index + 1}...`}
                  placeholderTextColor="#6B7280"
                  value={item}
                  onChangeText={(text) => {
                    const newGratitude = [...gratitude];
                    newGratitude[index] = text;
                    setGratitude(newGratitude);
                  }}
                />
              ))}
            </View>

            {/* Save Button */}
            <TouchableOpacity
              style={styles.saveButton}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                saveEntry();
              }}
            >
              <LinearGradient
                colors={["#3B82F6", "#2563EB", "#1D4ED8"]}
                style={styles.saveButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <MaterialCommunityIcons
                  name="content-save"
                  size={20}
                  color="#FFFFFF"
                />
                <ThemedText style={styles.saveButtonText}>
                  Save Entry
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>

            {/* Stats Section - Moved to Bottom */}
            <View style={styles.statsSection}>
              <ThemedText style={styles.sectionTitle}>Your Progress</ThemedText>
              <View style={styles.statsRow}>
                <View style={styles.statBox}>
                  <ThemedText style={styles.statNumber}>
                    {stats.totalEntries}
                  </ThemedText>
                  <ThemedText style={styles.statLabel}>
                    Days Journaled
                  </ThemedText>
                </View>
                <View style={styles.statBox}>
                  <ThemedText style={styles.statNumber}>
                    {stats.averageMood.toFixed(1)}
                  </ThemedText>
                  <ThemedText style={styles.statLabel}>Avg Mood</ThemedText>
                </View>
                <View style={styles.statBox}>
                  <ThemedText style={styles.statNumber}>
                    {stats.averageCraving.toFixed(1)}
                  </ThemedText>
                  <ThemedText style={styles.statLabel}>Avg Craving</ThemedText>
                </View>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>

        {/* Emergency Modal */}
        {showEmergency && (
          <Modal visible={showEmergency} transparent animationType="slide">
            <View style={styles.modalOverlay}>
              <View style={styles.emergencyModal}>
                <View style={styles.emergencyHeader}>
                  <MaterialCommunityIcons
                    name="alert-circle"
                    size={24}
                    color="#EF4444"
                  />
                  <ThemedText style={styles.emergencyTitle}>
                    Need Immediate Support?
                  </ThemedText>
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setShowEmergency(false)}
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
                    If you're experiencing intense cravings or need immediate
                    support, here are some resources:
                  </ThemedText>

                  <View style={styles.emergencyActions}>
                    <TouchableOpacity style={styles.emergencyAction}>
                      <MaterialCommunityIcons
                        name="phone"
                        size={20}
                        color="#10B981"
                      />
                      <ThemedText style={styles.emergencyActionText}>
                        Call SAMHSA Helpline: 1-800-662-4357
                      </ThemedText>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.emergencyAction}>
                      <MaterialCommunityIcons
                        name="web"
                        size={20}
                        color="#3B82F6"
                      />
                      <ThemedText style={styles.emergencyActionText}>
                        Visit AA Online Meetings
                      </ThemedText>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.emergencyAction}>
                      <MaterialCommunityIcons
                        name="heart"
                        size={20}
                        color="#EF4444"
                      />
                      <ThemedText style={styles.emergencyActionText}>
                        Crisis Text Line: Text HOME to 741741
                      </ThemedText>
                    </TouchableOpacity>
                  </View>

                  <ThemedText style={styles.affirmation}>
                    "You are stronger than you think. This moment will pass.
                    You've overcome challenges before, and you can do it again."
                  </ThemedText>
                </ScrollView>
              </View>
            </View>
          </Modal>
        )}

        {/* Calendar Modal */}
        <CalendarView
          visible={showCalendar}
          onClose={() => setShowCalendar(false)}
          pastEntries={pastEntries}
          onDateSelect={(date) => {
            // Handle date selection
          }}
        />
      </LinearGradient>
    </ThemedView>
  );
}
