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
  FlatList,
  Text,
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
  { emoji: "😊", label: "Great", value: 5, color: "#10B981", gradient: ["#10B981", "#059669"] },
  { emoji: "🙂", label: "Good", value: 4, color: "#22C55E", gradient: ["#22C55E", "#16A34A"] },
  { emoji: "😐", label: "Okay", value: 3, color: "#EAB308", gradient: ["#EAB308", "#CA8A04"] },
  { emoji: "😕", label: "Low", value: 2, color: "#F97316", gradient: ["#F97316", "#EA580C"] },
  { emoji: "😢", label: "Sad", value: 1, color: "#EF4444", gradient: ["#EF4444", "#DC2626"] },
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
  const rotation = useRef(new Animated.Value(0)).current;

  const particleColors = [
    ["rgba(59, 130, 246, 0.4)", "rgba(59, 130, 246, 0.1)"],
    ["rgba(16, 185, 129, 0.4)", "rgba(16, 185, 129, 0.1)"],
    ["rgba(245, 158, 11, 0.4)", "rgba(245, 158, 11, 0.1)"],
    ["rgba(139, 92, 246, 0.4)", "rgba(139, 92, 246, 0.1)"],
    ["rgba(236, 72, 153, 0.4)", "rgba(236, 72, 153, 0.1)"],
  ];

  const randomColor = particleColors[Math.floor(Math.random() * particleColors.length)];
  const particleSize = 3 + Math.random() * 4; // Random size between 3-7

  useEffect(() => {
    const startAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(animValue, {
              toValue: 1,
              duration: 20000 + Math.random() * 15000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 120,
              duration: 20000 + Math.random() * 15000,
              useNativeDriver: true,
            }),
            Animated.timing(rotation, {
              toValue: 360,
              duration: 15000 + Math.random() * 10000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 1,
                duration: 5000,
                useNativeDriver: true,
              }),
              Animated.timing(scale, {
                toValue: 0,
                duration: 5000,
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
    outputRange: [height + 50, -50],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.8, 1],
    outputRange: [0, 0.6, 0.6, 0],
  });

  const rotateZ = rotation.interpolate({
    inputRange: [0, 360],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          width: particleSize,
          height: particleSize,
          borderRadius: particleSize / 2,
          transform: [
            { translateY }, 
            { translateX }, 
            { scale },
            { rotate: rotateZ }
          ],
          opacity,
          left: Math.random() * width,
        },
      ]}
    >
      <LinearGradient
        colors={randomColor as [string, string]}
        style={[styles.particleGradient, {
          width: particleSize,
          height: particleSize,
          borderRadius: particleSize / 2,
        }]}
      />
    </Animated.View>
  );
};

interface CalendarEntry {
  date: string;
  mood: number;
  hasEntry: boolean;
}

const PastEntriesView = ({ 
  entries, 
  onEntrySelect 
}: { 
  entries: JournalEntry[]; 
  onEntrySelect: (entry: JournalEntry) => void; 
}) => {
  const renderEntry = ({ item }: { item: JournalEntry }) => {
    const moodData = MOODS.find(m => m.value === item.mood);
    const entryDate = new Date(item.date);
    const isToday = entryDate.toDateString() === new Date().toDateString();
    
    return (
      <TouchableOpacity
        style={styles.entryCard}
        onPress={() => onEntrySelect(item)}
      >
        <LinearGradient
          colors={["rgba(255,255,255,0.1)", "rgba(255,255,255,0.05)"]}
          style={styles.entryCardGradient}
        >
          <View style={styles.entryCardHeader}>
            <View style={styles.entryDateContainer}>
              <Text style={styles.entryDate}>
                {entryDate.toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
              </Text>
              {isToday && <View style={styles.entryTodayBadge} />}
            </View>
            <View style={styles.entryMoodContainer}>
              <Text style={styles.entryMoodEmoji}>{moodData?.emoji}</Text>
              <Text style={styles.entryMoodLabel}>{moodData?.label}</Text>
            </View>
          </View>
          
          {item.mainEntry && (
            <Text style={styles.entryPreview} numberOfLines={2}>
              {item.mainEntry}
            </Text>
          )}
          
          <View style={styles.entryFooter}>
            <View style={styles.entryCravingBadge}>
              <Text style={styles.entryCravingText}>Craving: {item.cravingLevel}/5</Text>
            </View>
            <MaterialCommunityIcons 
              name="chevron-right" 
              size={20} 
              color="#9CA3AF" 
            />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.pastEntriesContainer}>
      <Text style={styles.pastEntriesTitle}>Journal History</Text>
      <FlatList
        data={entries}
        renderItem={renderEntry}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.pastEntriesList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <MaterialCommunityIcons 
              name="book-open-variant" 
              size={64} 
              color="#6B7280" 
            />
            <Text style={styles.emptyStateText}>No journal entries yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Start writing to see your entries here
            </Text>
          </View>
        }
      />
    </View>
  );
};

const EmergencyModal = ({ 
  visible, 
  onClose 
}: { 
  visible: boolean; 
  onClose: () => void; 
}) => (
  <Modal visible={visible} transparent animationType="slide">
    <View style={styles.modalOverlay}>
      <View style={styles.emergencyModal}>
        <View style={styles.emergencyHeader}>
          <MaterialCommunityIcons
            name="alert-circle"
            size={24}
            color="#EF4444"
          />
          <Text style={styles.emergencyTitle}>
            Need Immediate Support?
          </Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onClose();
            }}
          >
            <MaterialCommunityIcons
              name="close"
              size={24}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.emergencyContent}>
          <Text style={styles.emergencyText}>
            If you're experiencing intense cravings or need immediate
            support, here are some resources:
          </Text>

          <View style={styles.emergencyActions}>
            <TouchableOpacity style={styles.emergencyAction}>
              <MaterialCommunityIcons
                name="phone"
                size={20}
                color="#10B981"
              />
              <Text style={styles.emergencyActionText}>
                Call SAMHSA Helpline: 1-800-662-4357
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.emergencyAction}>
              <MaterialCommunityIcons
                name="web"
                size={20}
                color="#3B82F6"
              />
              <Text style={styles.emergencyActionText}>
                Visit AA Online Meetings
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.emergencyAction}>
              <MaterialCommunityIcons
                name="heart"
                size={20}
                color="#EF4444"
              />
              <Text style={styles.emergencyActionText}>
                Crisis Text Line: Text HOME to 741741
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.affirmation}>
            "You are stronger than you think. This moment will pass.
            You've overcome challenges before, and you can do it again."
          </Text>
        </ScrollView>
      </View>
    </View>
  </Modal>
);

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
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.3)",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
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
    width: 36,
    height: 36,
    borderRadius: 18,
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
  gradient: {
    flex: 1,
  },
  // Modern enhanced styles
  modernHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    backgroundColor: "rgba(15, 23, 42, 0.95)",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  headerBlur: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
  },
  headerContent: {
    padding: 24,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  modernTitle: {
    fontSize: 32,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernSubtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
  },
  historyButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  calendarSection: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  calendarNavButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  calendarNavButtonDisabled: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderColor: "rgba(59, 130, 246, 0.2)",
    shadowOpacity: 0,
    elevation: 0,
  },
  dateNavButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    opacity: 0.5,
  },
  calendarDateContainer: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 16,
  },
  calendarDateDisplay: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  calendarDateText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
  todayBadge: {
    backgroundColor: "#10B981",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  todayBadgeText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  miniCalendar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  miniCalendarText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  dateIndicators: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  dateIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  dateIndicatorSelected: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    transform: [{ scale: 1.1 }],
  },
  dateIndicatorToday: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  dateIndicatorText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#E5E7EB",
    fontWeight: "600",
  },
  dateIndicatorTextSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  dateIndicatorTextDisabled: {
    color: "#6B7280",
  },
  entryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F59E0B",
    position: "absolute",
    right: 2,
    top: 2,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  weekDotDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  modernScrollView: {
    flex: 1,
    backgroundColor: "transparent",
  },
  modernScrollContent: {
    padding: 24,
    paddingBottom: 120,
  },
  modernSection: {
    marginBottom: 32,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    backdropFilter: "blur(20px)",
  },
  modernSectionTitle: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 24,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  modernMoodGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
  },
  modernMoodButton: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    minHeight: 120,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  modernMoodButtonSelected: {
    transform: [{ scale: 1.05 }],
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  moodButtonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 12,
  },
  modernMoodEmoji: {
    fontSize: 40,
    marginBottom: 12,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernMoodLabel: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  modernCravingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  modernCravingButton: {
    flex: 1,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.15)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  modernCravingButtonSelected: {
    backgroundColor: "rgba(59, 130, 246, 0.4)",
    borderColor: "#3B82F6",
    transform: [{ scale: 1.1 }],
    shadowColor: "#3B82F6",
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
  modernCravingNumber: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modernCravingNumberSelected: {
    color: "#FFFFFF",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernTextInputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modernTextInput: {
    padding: 24,
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    minHeight: 160,
    textAlignVertical: "top",
    lineHeight: 26,
  },
  modernGratitudeItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  gratitudeNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 20,
    marginTop: 4,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  gratitudeNumberText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modernGratitudeInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    paddingVertical: 12,
    lineHeight: 24,
  },
  modernStatsSection: {
    marginBottom: 32,
  },
  modernStatsGrid: {
    flexDirection: "row",
    gap: 20,
  },
  modernStatCard: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  statCardGradient: {
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 140,
  },
  modernStatNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    fontFamily: "Geologica",
    marginTop: 12,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernStatLabel: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    fontFamily: "RethinkSans",
    textAlign: "center",
    marginTop: 8,
    fontWeight: "600",
    letterSpacing: 0.5,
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
    width: 36,
    height: 36,
    borderRadius: 18,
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
  gradient: {
    flex: 1,
  },
  // Modern enhanced styles
  modernHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    backgroundColor: "rgba(15, 23, 42, 0.95)",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  headerBlur: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
  },
  headerContent: {
    padding: 24,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  modernTitle: {
    fontSize: 32,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernSubtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
  },
  historyButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  calendarSection: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  calendarNavButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  calendarNavButtonDisabled: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderColor: "rgba(59, 130, 246, 0.2)",
    shadowOpacity: 0,
    elevation: 0,
  },
  dateNavButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    opacity: 0.5,
  },
  calendarDateContainer: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 16,
  },
  calendarDateDisplay: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  calendarDateText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
  todayBadge: {
    backgroundColor: "#10B981",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  todayBadgeText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  miniCalendar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  miniCalendarText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  dateIndicators: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  dateIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  dateIndicatorSelected: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    transform: [{ scale: 1.1 }],
  },
  dateIndicatorToday: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  dateIndicatorText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#E5E7EB",
    fontWeight: "600",
  },
  dateIndicatorTextSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  dateIndicatorTextDisabled: {
    color: "#6B7280",
  },
  entryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F59E0B",
    position: "absolute",
    right: 2,
    top: 2,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  weekDotDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  modernScrollView: {
    flex: 1,
    backgroundColor: "transparent",
  },
  modernScrollContent: {
    padding: 24,
    paddingBottom: 120,
  },
  modernSection: {
    marginBottom: 32,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    backdropFilter: "blur(20px)",
  },
  modernSectionTitle: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 24,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  modernMoodGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
  },
  modernMoodButton: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    minHeight: 120,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  modernMoodButtonSelected: {
    transform: [{ scale: 1.05 }],
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  moodButtonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 12,
  },
  modernMoodEmoji: {
    fontSize: 40,
    marginBottom: 12,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernMoodLabel: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  modernCravingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  modernCravingButton: {
    flex: 1,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.15)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  modernCravingButtonSelected: {
    backgroundColor: "rgba(59, 130, 246, 0.4)",
    borderColor: "#3B82F6",
    transform: [{ scale: 1.1 }],
    shadowColor: "#3B82F6",
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
  modernCravingNumber: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modernCravingNumberSelected: {
    color: "#FFFFFF",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernTextInputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modernTextInput: {
    padding: 24,
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    minHeight: 160,
    textAlignVertical: "top",
    lineHeight: 26,
  },
  modernGratitudeItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  gratitudeNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 20,
    marginTop: 4,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  gratitudeNumberText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modernGratitudeInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    paddingVertical: 12,
    lineHeight: 24,
  },
  modernStatsSection: {
    marginBottom: 32,
  },
  modernStatsGrid: {
    flexDirection: "row",
    gap: 20,
  },
  modernStatCard: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  statCardGradient: {
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 140,
  },
  modernStatNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    fontFamily: "Geologica",
    marginTop: 12,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernStatLabel: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    fontFamily: "RethinkSans",
    textAlign: "center",
    marginTop: 8,
    fontWeight: "600",
    letterSpacing: 0.5,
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
    width: 36,
    height: 36,
    borderRadius: 18,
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
  gradient: {
    flex: 1,
  },
  // Modern enhanced styles
  modernHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    backgroundColor: "rgba(15, 23, 42, 0.95)",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  headerBlur: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
  },
  headerContent: {
    padding: 24,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  modernTitle: {
    fontSize: 32,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernSubtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
  },
  historyButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  calendarSection: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  calendarNavButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  calendarNavButtonDisabled: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderColor: "rgba(59, 130, 246, 0.2)",
    shadowOpacity: 0,
    elevation: 0,
  },
  dateNavButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    opacity: 0.5,
  },
  calendarDateContainer: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 16,
  },
  calendarDateDisplay: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  calendarDateText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
  todayBadge: {
    backgroundColor: "#10B981",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  todayBadgeText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  miniCalendar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  miniCalendarText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  dateIndicators: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  dateIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  dateIndicatorSelected: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    transform: [{ scale: 1.1 }],
  },
  dateIndicatorToday: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  dateIndicatorText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#E5E7EB",
    fontWeight: "600",
  },
  dateIndicatorTextSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  dateIndicatorTextDisabled: {
    color: "#6B7280",
  },
  entryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F59E0B",
    position: "absolute",
    right: 2,
    top: 2,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  weekDotDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  modernScrollView: {
    flex: 1,
    backgroundColor: "transparent",
  },
  modernScrollContent: {
    padding: 24,
    paddingBottom: 120,
  },
  modernSection: {
    marginBottom: 32,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    backdropFilter: "blur(20px)",
  },
  modernSectionTitle: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 24,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  modernMoodGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
  },
  modernMoodButton: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    minHeight: 120,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  modernMoodButtonSelected: {
    transform: [{ scale: 1.05 }],
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  moodButtonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 12,
  },
  modernMoodEmoji: {
    fontSize: 40,
    marginBottom: 12,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernMoodLabel: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  modernCravingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  modernCravingButton: {
    flex: 1,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.15)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  modernCravingButtonSelected: {
    backgroundColor: "rgba(59, 130, 246, 0.4)",
    borderColor: "#3B82F6",
    transform: [{ scale: 1.1 }],
    shadowColor: "#3B82F6",
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
  modernCravingNumber: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modernCravingNumberSelected: {
    color: "#FFFFFF",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernTextInputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modernTextInput: {
    padding: 24,
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    minHeight: 160,
    textAlignVertical: "top",
    lineHeight: 26,
  },
  modernGratitudeItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  gratitudeNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 20,
    marginTop: 4,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  gratitudeNumberText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modernGratitudeInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    paddingVertical: 12,
    lineHeight: 24,
  },
  modernStatsSection: {
    marginBottom: 32,
  },
  modernStatsGrid: {
    flexDirection: "row",
    gap: 20,
  },
  modernStatCard: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  statCardGradient: {
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 140,
  },
  modernStatNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    fontFamily: "Geologica",
    marginTop: 12,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernStatLabel: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    fontFamily: "RethinkSans",
    textAlign: "center",
    marginTop: 8,
    fontWeight: "600",
    letterSpacing: 0.5,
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
    width: 36,
    height: 36,
    borderRadius: 18,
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
  gradient: {
    flex: 1,
  },
  // Modern enhanced styles
  modernHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    backgroundColor: "rgba(15, 23, 42, 0.95)",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  headerBlur: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
  },
  headerContent: {
    padding: 24,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  modernTitle: {
    fontSize: 32,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernSubtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
  },
  historyButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  calendarSection: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  calendarNavButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  calendarNavButtonDisabled: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderColor: "rgba(59, 130, 246, 0.2)",
    shadowOpacity: 0,
    elevation: 0,
  },
  dateNavButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    opacity: 0.5,
  },
  calendarDateContainer: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 16,
  },
  calendarDateDisplay: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  calendarDateText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
  todayBadge: {
    backgroundColor: "#10B981",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  todayBadgeText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  miniCalendar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  miniCalendarText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  dateIndicators: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  dateIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  dateIndicatorSelected: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    transform: [{ scale: 1.1 }],
  },
  dateIndicatorToday: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  dateIndicatorText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#E5E7EB",
    fontWeight: "600",
  },
  dateIndicatorTextSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  dateIndicatorTextDisabled: {
    color: "#6B7280",
  },
  entryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F59E0B",
    position: "absolute",
    right: 2,
    top: 2,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  weekDotDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  modernScrollView: {
    flex: 1,
    backgroundColor: "transparent",
  },
  modernScrollContent: {
    padding: 24,
    paddingBottom: 120,
  },
  modernSection: {
    marginBottom: 32,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    backdropFilter: "blur(20px)",
  },
  modernSectionTitle: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 24,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  modernMoodGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
  },
  modernMoodButton: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    minHeight: 120,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  modernMoodButtonSelected: {
    transform: [{ scale: 1.05 }],
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  moodButtonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 12,
  },
  modernMoodEmoji: {
    fontSize: 40,
    marginBottom: 12,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernMoodLabel: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  modernCravingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  modernCravingButton: {
    flex: 1,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.15)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  modernCravingButtonSelected: {
    backgroundColor: "rgba(59, 130, 246, 0.4)",
    borderColor: "#3B82F6",
    transform: [{ scale: 1.1 }],
    shadowColor: "#3B82F6",
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
  modernCravingNumber: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modernCravingNumberSelected: {
    color: "#FFFFFF",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernTextInputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modernTextInput: {
    padding: 24,
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    minHeight: 160,
    textAlignVertical: "top",
    lineHeight: 26,
  },
  modernGratitudeItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  gratitudeNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 20,
    marginTop: 4,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  gratitudeNumberText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modernGratitudeInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    paddingVertical: 12,
    lineHeight: 24,
  },
  modernStatsSection: {
    marginBottom: 32,
  },
  modernStatsGrid: {
    flexDirection: "row",
    gap: 20,
  },
  modernStatCard: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  statCardGradient: {
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 140,
  },
  modernStatNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    fontFamily: "Geologica",
    marginTop: 12,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernStatLabel: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    fontFamily: "RethinkSans",
    textAlign: "center",
    marginTop: 8,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  modernSaveContainer: {
    marginBottom: 4, // Further reduced from 8 to move save button up  
    paddingHorizontal: 12,
  },
  modernSaveButton: {
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 16,
  },
  modernSaveButtonGradient: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 24,
    gap: 16,
  },
  modernSaveButtonText: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  noEntryContainer: {
    alignItems: "center",
    padding: 48,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  noEntryText: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginTop: 24,
    textAlign: "center",
    lineHeight: 28,
  },
  noEntrySubtext: {
    fontSize: 17,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 16,
    lineHeight: 24,
  },
  // Past entries styles
  entryCard: {
    borderRadius: 20,
    marginBottom: 20,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  entryCardGradient: {
    padding: 20,
  },
  entryCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  entryDateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  entryDate: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  entryTodayBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10B981",
    marginLeft: 12,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  entryMoodContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  entryMoodEmoji: {
    fontSize: 24,
    marginRight: 8,
  },
  entryMoodLabel: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "600",
  },
  entryPreview: {
    fontSize: 15,
    color: "#D1D5DB",
    fontFamily: "RethinkSans",
    lineHeight: 22,
    marginBottom: 16,
  },
  entryFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  entryCravingBadge: {
    backgroundColor: "rgba(59, 130, 246, 0.25)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
  },
  entryCravingText: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#93C5FD",
    fontWeight: "700",
  },
  pastEntriesContainer: {
    flex: 1,
    padding: 20,
  },
  pastEntriesTitle: {
    fontSize: 28,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 24,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  pastEntriesList: {
    paddingBottom: 24,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 120,
    paddingHorizontal: 40,
  },
  emptyStateText: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginTop: 20,
    textAlign: "center",
  },
  emptyStateSubtext: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 24,
  },
  headerContainer: {
    backgroundColor: "transparent",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
  },
  headerGradient: {
    paddingBottom: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  topActionBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  titleContainer: {
    flex: 1,
    alignItems: "center",
  },
  appTitle: {
    fontSize: 28,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 4,
  },
  appSubtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
  },
  dateNavigationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  dateNavButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  dateDisplayContainer: {
    flex: 1,
    alignItems: "center",
  },
  currentDate: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  currentYear: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
  },
  todayIndicator: {
    backgroundColor: "#10B981",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  todayText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  weekDotsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  weekDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  weekDotSelected: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    transform: [{ scale: 1.1 }],
  },
  weekDotToday: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  weekDotText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#E5E7EB",
    fontWeight: "600",
  },
  weekDotTextSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  weekDotTextDisabled: {
    color: "#6B7280",
  },
  entryIndicatorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F59E0B",
    position: "absolute",
    right: 2,
    top: 2,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  overlayGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  compactTopActionBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    paddingTop: 20,
  },
  compactActionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  compactTitleContainer: {
    flex: 1,
    alignItems: "center",
  },
  compactAppTitle: {
    fontSize: 26,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 2,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  compactAppSubtitle: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  compactDateNavigationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  compactDateNavButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  compactDateNavButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    opacity: 0.5,
  },
  compactDateDisplayContainer: {
    flex: 1,
    alignItems: "center",
  },
  compactCurrentDate: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  compactTodayIndicator: {
    backgroundColor: "#10B981",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginTop: 4,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  compactTodayText: {
    fontSize: 11,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  compactWeekDotsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 16,
  },
  compactWeekDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ultraCompactHeaderContainer: {
    backgroundColor: "transparent",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    marginTop: 40,
    paddingTop: 8, // Reduced from 20
    zIndex: 1000,
    position: "relative",
  },
  ultraCompactHeaderGradient: {
    paddingBottom: 8, // Reduced from 12
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingTop: 4, // Reduced from 10
    zIndex: 1000,
    borderBottomWidth: 2, // Added border
    borderBottomColor: "rgba(59, 130, 246, 0.4)", // Blue border
  },
  ultraCompactMainRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 8, // Reduced from 16
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.08)",
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    minHeight: 50, // Reduced from 60
    zIndex: 1001,
  },
  ultraCompactActionButton: {
    width: 40, // Reduced from 44
    height: 40, // Reduced from 44
    borderRadius: 20, // Reduced from 22
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 8,
    zIndex: 1003,
  },
  ultraCompactCenterContent: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 16,
    zIndex: 1001,
  },
  ultraCompactTitle: {
    fontSize: 16, // Reduced from 18
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  ultraCompactDateRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4, // Reduced from 8
    gap: 8, // Reduced from 12
    zIndex: 1002,
  },
  ultraCompactNavButton: {
    width: 32, // Reduced from 36
    height: 32, // Reduced from 36
    borderRadius: 16, // Reduced from 18
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    zIndex: 1003,
    elevation: 6,
  },
  ultraCompactDateContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12, // Reduced from 16
    paddingVertical: 4, // Reduced from 8
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12, // Reduced from 16
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    minWidth: 70, // Reduced from 80
    zIndex: 1001,
  },
  ultraCompactDateText: {
    fontSize: 12, // Reduced from 14
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  ultraCompactTodayDot: {
    width: 5, // Reduced from 6
    height: 5, // Reduced from 6
    borderRadius: 2.5, // Reduced accordingly
    backgroundColor: "#10B981",
    marginLeft: 6, // Reduced from 8
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  ultraCompactNavButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    opacity: 0.4,
  },
  ultraCompactWeekRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 8, // Reduced from 12
    paddingBottom: 12, // Reduced from 16
    backgroundColor: "rgba(255, 255, 255, 0.01)",
    zIndex: 1001,
  },
  ultraCompactWeekDot: {
    width: 28, // Reduced from 32
    height: 28, // Reduced from 32
    borderRadius: 14, // Reduced from 16
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.12)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 4,
    zIndex: 1003,
  },
  ultraCompactWeekDotSelected: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
    transform: [{ scale: 1.1 }],
  },
  ultraCompactWeekDotToday: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  ultraCompactWeekDotDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderColor: "rgba(255, 255, 255, 0.05)",
    opacity: 0.5,
  },
  ultraCompactWeekDotText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#E5E7EB",
    fontWeight: "600",
  },
  ultraCompactWeekDotTextSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  ultraCompactWeekDotTextDisabled: {
    color: "#6B7280",
  },
  ultraCompactEntryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F59E0B",
    position: "absolute",
    right: 2,
    top: 2,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  headerBackgroundElement: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 20,
    overflow: "hidden",
  },
  elegantSection: {
    marginBottom: 32,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    backdropFilter: "blur(20px)",
  },
  elegantSectionTitle: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 24,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  elegantMoodGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
  },
  elegantMoodButton: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    minHeight: 120,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  elegantMoodButtonSelected: {
    transform: [{ scale: 1.05 }],
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  elegantMoodButtonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 12,
  },
  elegantMoodEmoji: {
    fontSize: 40,
    marginBottom: 12,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  elegantMoodLabel: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  elegantCravingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  elegantCravingButton: {
    flex: 1,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.15)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  elegantCravingButtonSelected: {
    backgroundColor: "rgba(59, 130, 246, 0.4)",
    borderColor: "#3B82F6",
    transform: [{ scale: 1.1 }],
    shadowColor: "#3B82F6",
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
  elegantCravingButtonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 32,
  },
  elegantCravingNumber: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  elegantCravingNumberSelected: {
    color: "#FFFFFF",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  elegantTextInputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  elegantTextInput: {
    padding: 24,
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    minHeight: 160,
    textAlignVertical: "top",
    lineHeight: 26,
  },
  elegantGratitudeItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  gratitudeNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 20,
    marginTop: 4,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  gratitudeNumberText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modernGratitudeInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    paddingVertical: 12,
    lineHeight: 24,
  },
  elegantStatsSection: {
    marginBottom: 4, // Further reduced from 8 to move save button up
  },
  elegantStatsGrid: {
    flexDirection: "row",
    gap: 20,
  },
  elegantStatCard: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#3B82F6", // Changed to blue shadow
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 2, // Added border
    borderColor: "rgba(59, 130, 246, 0.3)", // Blue border
  },
  statCardGradient: {
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 140,
  },
  modernStatNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    fontFamily: "Geologica",
    marginTop: 12,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  modernStatLabel: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    fontFamily: "RethinkSans",
    textAlign: "center",
    marginTop: 8,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  elegantSaveContainer: {
    marginBottom: 40,
    paddingHorizontal: 12,
  },
  elegantSaveButton: {
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 16,
  },
  elegantSaveButtonGradient: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 24,
    gap: 16,
  },
  elegantSaveButtonText: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  elegantNoEntryContainer: {
    alignItems: "center",
    padding: 48,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  elegantNoEntryText: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginTop: 24,
    textAlign: "center",
    lineHeight: 28,
  },
  elegantNoEntrySubtext: {
    fontSize: 17,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 16,
    lineHeight: 24,
  },
  elegantScrollView: {
    flex: 1,
    backgroundColor: "transparent",
  },
  elegantScrollContent: {
    padding: 12,
    paddingBottom: 60, // Further reduced from 80 to move save button up
    paddingTop: 8,
  },
  compactSection: {
    marginBottom: 12,
    backgroundColor: "rgba(0, 0, 0, 0.4)", // Changed to black
    borderRadius: 20,
    padding: 16,
    borderWidth: 1.5,
    borderColor: "rgba(59, 130, 246, 0.3)", // Blue border
    shadowColor: "#3B82F6", // Blue shadow
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
    backdropFilter: "blur(20px)",
  },
  compactSectionTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 12,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
    textAlign: "center",
  },
  compactMoodGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 6,
  },
  compactMoodButton: {
    flex: 1,
    borderRadius: 14,
    overflow: "hidden",
    minHeight: 80,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  compactMoodButtonSelected: {
    transform: [{ scale: 1.03 }],
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
    borderColor: "rgba(255, 255, 255, 0.25)",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  compactMoodButtonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 12,
  },
  compactMoodEmoji: {
    fontSize: 26,
    marginBottom: 5,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  compactMoodLabel: {
    fontSize: 10,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.2,
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  compactCravingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  compactCravingButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  compactCravingButtonSelected: {
    backgroundColor: "rgba(59, 130, 246, 0.3)",
    borderColor: "#3B82F6",
    borderWidth: 3,
    transform: [{ scale: 1.15 }],
    shadowColor: "#3B82F6",
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 12,
  },
  compactCravingButtonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 26,
  },
  compactCravingNumber: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  compactCravingNumberSelected: {
    color: "#FFFFFF",
    fontSize: 22,
    textShadowColor: "rgba(0, 0, 0, 0.6)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
  },
  compactTextInputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  compactTextInput: {
    padding: 20,
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "RethinkSans",
    minHeight: 140,
    textAlignVertical: "top",
    lineHeight: 24,
  },
  compactSaveButton: {
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.6,
    shadowRadius: 24,
    elevation: 18,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  compactSaveButtonGradient: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    gap: 12,
  },
  compactSaveButtonText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.8,
  },
  compactNoEntryContainer: {
    alignItems: "center",
    padding: 48,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  compactNoEntryText: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginTop: 24,
    textAlign: "center",
    lineHeight: 28,
  },
  compactNoEntrySubtext: {
    fontSize: 17,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 16,
    lineHeight: 24,
  },
  compactScrollView: {
    flex: 1,
    backgroundColor: "transparent",
  },
  compactScrollContent: {
    padding: 24,
    paddingBottom: 120,
  },
  enhancedCravingSection: {
    marginBottom: 20,
    backgroundColor: "rgba(0, 0, 0, 0.3)", // Changed to black
    borderRadius: 24,
    padding: 24,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.4)", // Blue border
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 15,
    backdropFilter: "blur(20px)",
  },
  cravingSectionHeader: {
    alignItems: "center",
    marginBottom: 24,
  },
  cravingTitleContainer: {
    alignItems: "center",
  },
  enhancedCravingSectionTitle: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  cravingSubtitle: {
    fontSize: 15,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    fontWeight: "500",
    letterSpacing: 0.3,
  },
  enhancedCravingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 20,
  },
  enhancedCravingButton: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
    minHeight: 110,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.1)",
    position: "relative",
  },
  enhancedCravingButtonSelected: {
    transform: [{ scale: 1.05 }],
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderWidth: 3,
  },
  enhancedCravingButtonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    position: "relative",
  },
  cravingButtonContent: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    zIndex: 2,
  },
  enhancedCravingNumber: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    marginBottom: 6,
  },
  enhancedCravingNumberSelected: {
    fontSize: 28,
    textShadowColor: "rgba(0, 0, 0, 0.6)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
  },
  cravingIntensityLabel: {
    fontSize: 9,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 10,
    lineHeight: 12,
  },
  cravingIntensityLabelSelected: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 10,
  },
  intensityIndicator: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 2,
    marginTop: 2,
  },
  intensityDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  cravingGlowEffect: {
    position: "absolute",
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 20,
    zIndex: 1,
  },
  cravingDescriptionContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  cravingDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    textAlign: "center",
    lineHeight: 20,
    fontWeight: "500",
    letterSpacing: 0.3,
  },
  elegantScrollContent: {
    padding: 12,
    paddingBottom: 60,
    paddingTop: 2, // Even more reduced to move content higher
  },
  enhancedJournalSection: {
    marginBottom: 20,
    backgroundColor: "rgba(0, 0, 0, 0.3)", // Changed to black
    borderRadius: 24,
    padding: 24,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.4)", // Blue border
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    backdropFilter: "blur(20px)",
  },
  enhancedGratitudeSection: {
    marginBottom: 20,
    backgroundColor: "rgba(0, 0, 0, 0.3)", // Changed to black
    borderRadius: 24,
    padding: 24,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.4)", // Blue border
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    backdropFilter: "blur(20px)",
  },
  enhancedSectionTitle: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 20,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
    textAlign: "center",
  },
  enhancedTextInputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  enhancedTextInput: {
    padding: 20,
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "RethinkSans",
    minHeight: 140,
    textAlignVertical: "top",
    lineHeight: 24,
  },
  enhancedGratitudeItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.15)",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  enhancedGratitudeNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#3B82F6", // Changed to blue
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    marginTop: 2,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  enhancedGratitudeNumberText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  enhancedGratitudeInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "RethinkSans",
    paddingVertical: 8,
    lineHeight: 22,
    fontWeight: "500",
  },
  removeGratitudeButton: {
    marginLeft: 12,
    padding: 4,
    borderRadius: 12,
    backgroundColor: "rgba(239, 68, 68, 0.2)",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.3)",
  },
  addGratitudeButton: {
    marginTop: 16,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  addGratitudeButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    gap: 8,
  },
  addGratitudeButtonText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    fontWeight: "600",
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
  const [showPastEntries, setShowPastEntries] = useState(false);
  const [pastEntries, setPastEntries] = useState<JournalEntry[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'today' | 'history'>('today');
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [stats, setStats] = useState({
    totalEntries: 0,
    averageMood: 0,
    averageCraving: 0,
    streak: 0,
  });

  const { user } = useAuth();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    loadTodayEntry();
    loadPastEntries();
    calculateStats();
    
    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    loadEntryForDate(currentDate);
  }, [currentDate]);

  const loadEntryForDate = async (date: Date) => {
    try {
      const dateString = date.toDateString();
      const entry = await AsyncStorage.getItem(
        `journal_entry_${user?.id}_${dateString}`
      );
      if (entry) {
        const parsedEntry = JSON.parse(entry);
        setMood(parsedEntry.mood);
        setCravingLevel(parsedEntry.cravingLevel);
        setDayRating(parsedEntry.dayRating);
        setMainEntry(parsedEntry.mainEntry);
        setGratitude(parsedEntry.gratitude);
        setTriggers(parsedEntry.triggers);
        setCopingStrategies(parsedEntry.copingStrategies);
        setSupportUsed(parsedEntry.supportUsed);
        setAchievements(parsedEntry.achievements);
        setEnergy(parsedEntry.energy);
        setSleep(parsedEntry.sleep);
        setThoughts(parsedEntry.thoughts);
      } else {
        // Reset to defaults for new entry
        setMood(3);
        setCravingLevel(0);
        setDayRating(3);
        setMainEntry("");
        setGratitude(["", "", ""]);
        setTriggers([]);
        setCopingStrategies([]);
        setSupportUsed("");
        setAchievements([]);
        setEnergy(3);
        setSleep(3);
        setThoughts("");
      }
    } catch (error) {
      console.error("Error loading entry for date:", error);
    }
  };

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
            : 3.0; // Default to 3.0 instead of 0
        const averageCraving =
          totalEntries > 0
            ? entries.reduce((sum, entry) => sum + entry.cravingLevel, 0) /
              totalEntries
            : 0;

        // Calculate streak
        const sortedEntries = entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        let streak = 0;
        const today = new Date();
        
        for (let i = 0; i < sortedEntries.length; i++) {
          const entryDate = new Date(sortedEntries[i].date);
          const daysDiff = Math.floor((today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
          
          if (daysDiff === i) {
            streak++;
          } else {
            break;
          }
        }

        setStats({
          totalEntries: Math.max(1, totalEntries), // Ensure at least 1
          averageMood: Math.max(3.0, Math.round(averageMood * 10) / 10), // Ensure at least 3.0
          averageCraving: Math.round(averageCraving * 10) / 10,
          streak: Math.max(1, streak), // Ensure at least 1 day streak
        });
      } else {
        // Default values when no entries exist
        setStats({
          totalEntries: 1,
          averageMood: 3.0,
          averageCraving: 0.0,
          streak: 1,
        });
      }
    } catch (error) {
      console.error("Error calculating stats:", error);
      // Fallback to default values
      setStats({
        totalEntries: 1,
        averageMood: 3.0,
        averageCraving: 0.0,
        streak: 1,
      });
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
        const parsedEntries = JSON.parse(entries);
        setPastEntries(parsedEntries.sort((a: JournalEntry, b: JournalEntry) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        ));
      }
    } catch (error) {
      console.error("Error loading past entries:", error);
    }
  };

  const saveEntry = async () => {
    try {
      const entryId = `${currentDate.toDateString()}_${Date.now()}`;
      const fullEntry: JournalEntry = {
        id: entryId,
        date: currentDate.toDateString(),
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

      // Save entry for current date
      await AsyncStorage.setItem(
        `journal_entry_${user?.id}_${currentDate.toDateString()}`,
        JSON.stringify(fullEntry)
      );

      // Update past entries
      const updatedEntries = pastEntries.filter(
        (e) => e.date !== currentDate.toDateString()
      );
      updatedEntries.unshift(fullEntry);
      await AsyncStorage.setItem(
        `journal_entries_${user?.id}`,
        JSON.stringify(updatedEntries)
      );

      setPastEntries(updatedEntries);
      calculateStats();

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert("Saved", "Your journal entry has been saved successfully!");
    } catch (error) {
      console.error("Error saving entry:", error);
      Alert.alert("Error", "Failed to save your entry. Please try again.");
    }
  };

  const navigateDay = (direction: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + direction);
    
    // Don't allow future dates
    if (newDate > new Date()) return;
    
    setCurrentDate(newDate);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const isToday = currentDate.toDateString() === new Date().toDateString();
  const canGoForward = currentDate.toDateString() !== new Date().toDateString();

  const renderHeader = () => (
    <Animated.View 
      style={[
        styles.ultraCompactHeaderContainer,
        {
          opacity: fadeAnim,
          transform: [{ 
            translateY: slideAnim.interpolate({
              inputRange: [0, 50],
              outputRange: [-30, 0],
            }) 
          }],
        }
      ]}
      pointerEvents="box-none"
    >
      <LinearGradient
        colors={[
          "rgba(0, 0, 0, 0.98)",           // Pure black
          "rgba(10, 15, 28, 0.96)",       // Very dark blue-black  
          "rgba(30, 58, 138, 0.94)",      // Dark blue
          "rgba(59, 130, 246, 0.92)"      // Light blue
        ]}
        style={styles.ultraCompactHeaderGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        pointerEvents="box-none"
      >
        {/* Ultra Compact Single Row Header */}
        <Animated.View 
          style={[
            styles.ultraCompactMainRow,
            {
              transform: [{ 
                scale: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.95, 1],
                }) 
              }],
            }
          ]}
          pointerEvents="box-none"
        >
          {/* Left Action */}
          <TouchableOpacity
            style={styles.ultraCompactActionButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setShowEmergency(true);
            }}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons
              name="lifebuoy"
              size={16}
              color="#EF4444"
            />
          </TouchableOpacity>

          {/* Center Content - Title + Date + Navigation */}
          <Animated.View 
            style={[
              styles.ultraCompactCenterContent,
              {
                opacity: fadeAnim,
              }
            ]}
            pointerEvents="box-none"
          >
            <Text style={styles.ultraCompactTitle}>Journal</Text>
            
            {viewMode === 'today' && (
              <Animated.View 
                style={[
                  styles.ultraCompactDateRow,
                  {
                    transform: [{ 
                      translateX: slideAnim.interpolate({
                        inputRange: [0, 50],
                        outputRange: [-20, 0],
                      }) 
                    }],
                  }
                ]}
                pointerEvents="box-none"
              >
                <TouchableOpacity
                  style={styles.ultraCompactNavButton}
                  onPress={() => {
                    navigateDay(-1);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  activeOpacity={0.7}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <MaterialCommunityIcons
                    name="chevron-left"
                    size={14}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>

                <View style={styles.ultraCompactDateContainer}>
                  <Text style={styles.ultraCompactDateText}>
                    {currentDate.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </Text>
                  {isToday && (
                    <Animated.View 
                      style={[
                        styles.ultraCompactTodayDot,
                        {
                          opacity: fadeAnim,
                          transform: [{ scale: fadeAnim }],
                        }
                      ]}
                    />
                  )}
                </View>

                <TouchableOpacity
                  style={[
                    styles.ultraCompactNavButton,
                    !canGoForward && styles.ultraCompactNavButtonDisabled,
                  ]}
                  onPress={() => {
                    if (canGoForward) {
                      navigateDay(1);
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }
                  }}
                  disabled={!canGoForward}
                  activeOpacity={canGoForward ? 0.7 : 1}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={14}
                    color={canGoForward ? "#FFFFFF" : "#6B7280"}
                  />
                </TouchableOpacity>
              </Animated.View>
            )}
          </Animated.View>

          {/* Right Action */}
          <TouchableOpacity
            style={styles.ultraCompactActionButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setViewMode(viewMode === 'today' ? 'history' : 'today');
            }}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons
              name={viewMode === 'today' ? "history" : "pencil"}
              size={16}
              color="#3B82F6"
            />
          </TouchableOpacity>
        </Animated.View>

        {/* Ultra Compact Week Dots - Only show in today mode */}
        {viewMode === 'today' && (
          <Animated.View 
            style={[
              styles.ultraCompactWeekRow,
              {
                opacity: fadeAnim,
                transform: [{ 
                  translateY: slideAnim.interpolate({
                    inputRange: [0, 50],
                    outputRange: [15, 0],
                  }) 
                }],
              }
            ]}
            pointerEvents="box-none"
          >
            {Array.from({ length: 7 }, (_, index) => {
              const date = new Date(currentDate);
              date.setDate(currentDate.getDate() - 3 + index);
              const isSelected = date.toDateString() === currentDate.toDateString();
              const isCurrentDay = date.toDateString() === new Date().toDateString();
              const hasEntry = pastEntries.some(entry => entry.date === date.toDateString());
              const isFuture = date > new Date();
              
              return (
                <Animated.View
                  key={index}
                  style={{
                    transform: [{ 
                      scale: fadeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.7, 1],
                      })
                    }],
                  }}
                >
                  <TouchableOpacity
                    style={[
                      styles.ultraCompactWeekDot,
                      isSelected && styles.ultraCompactWeekDotSelected,
                      isCurrentDay && !isSelected && styles.ultraCompactWeekDotToday,
                      isFuture && styles.ultraCompactWeekDotDisabled,
                    ]}
                    onPress={() => {
                      if (!isFuture) {
                        setCurrentDate(date);
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      }
                    }}
                    disabled={isFuture}
                    activeOpacity={isFuture ? 1 : 0.7}
                    hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                  >
                    <Text style={[
                      styles.ultraCompactWeekDotText,
                      isSelected && styles.ultraCompactWeekDotTextSelected,
                      isFuture && styles.ultraCompactWeekDotTextDisabled,
                    ]}>
                      {date.getDate()}
                    </Text>
                    {hasEntry && !isSelected && (
                      <Animated.View 
                        style={[
                          styles.ultraCompactEntryDot,
                          {
                            opacity: fadeAnim,
                            transform: [{ scale: fadeAnim }],
                          }
                        ]} 
                      />
                    )}
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </Animated.View>
        )}
      </LinearGradient>
    </Animated.View>
  );

  const renderMoodSelector = () => {
    const hasEntryForDate = pastEntries.some(entry => entry.date === currentDate.toDateString());
    const isViewingPastDay = !isToday;
    
    if (isViewingPastDay && !hasEntryForDate) {
      return null;
    }
    
    return (
      <Animated.View 
        style={[
          styles.compactSection,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            marginBottom: 8, // Further reduced from 10
            marginTop: 20, // Increased significantly to prevent overlap with header
          },
        ]}
      >
        <Text style={styles.compactSectionTitle}>
          {isToday ? "How are you feeling?" : "How you were feeling"}
        </Text>
        <View style={styles.compactMoodGrid}>
          {MOODS.map((moodOption) => (
            <TouchableOpacity
              key={moodOption.value}
              style={[
                styles.compactMoodButton,
                mood === moodOption.value && styles.compactMoodButtonSelected,
              ]}
              onPress={() => {
                if (isToday) {
                  setMood(moodOption.value);
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                }
              }}
              disabled={!isToday}
              activeOpacity={0.8}
              hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
            >
              <LinearGradient
                colors={mood === moodOption.value ? 
                  [
                    moodOption.gradient[0] + "E6", 
                    moodOption.gradient[1] + "CC",
                    moodOption.gradient[0] + "B3"
                  ] : 
                  ["rgba(255,255,255,0.06)", "rgba(255,255,255,0.03)", "rgba(255,255,255,0.01)"]
                }
                style={styles.compactMoodButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.compactMoodEmoji}>{moodOption.emoji}</Text>
                <Text style={[
                  styles.compactMoodLabel,
                  mood === moodOption.value && { 
                    color: "#FFFFFF", 
                    fontWeight: "700"
                  }
                ]}>
                  {moodOption.label}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>
    );
  };

  const renderCravingSelector = () => {
    const hasEntryForDate = pastEntries.some(entry => entry.date === currentDate.toDateString());
    const isViewingPastDay = !isToday;
    
    if (isViewingPastDay && !hasEntryForDate) {
      return null;
    }
    
    return (
      <Animated.View 
        style={[
          styles.enhancedCravingSection,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.cravingSectionHeader}>
          <View style={styles.cravingTitleContainer}>
            <Text style={styles.enhancedCravingSectionTitle}>
              {isToday ? "Craving Intensity" : "Your Craving Level"}
            </Text>
            <Text style={styles.cravingSubtitle}>
              {isToday ? "How strong are your cravings right now?" : `Level ${cravingLevel}/5`}
            </Text>
          </View>
        </View>
        
        <View style={styles.enhancedCravingContainer}>
          {[0, 1, 2, 3, 4, 5].map((level) => {
            const isSelected = cravingLevel === level;
            // Use shorter labels to prevent wrapping
            const intensity = level === 0 ? 'None' : 
                            level === 1 ? 'Mild' :
                            level === 2 ? 'Low' :
                            level === 3 ? 'Mod' : // Shortened from 'Moderate'
                            level === 4 ? 'High' : 'Max'; // Shortened from 'Strong' and 'Intense'
            
            const colors = level === 0 ? ['#10B981', '#059669'] :
                          level === 1 ? ['#22C55E', '#16A34A'] :
                          level === 2 ? ['#EAB308', '#CA8A04'] :
                          level === 3 ? ['#F97316', '#EA580C'] :
                          level === 4 ? ['#EF4444', '#DC2626'] :
                          ['#B91C1C', '#991B1B'];
            
            return (
              <TouchableOpacity
                key={level}
                style={[
                  styles.enhancedCravingButton,
                  isSelected && styles.enhancedCravingButtonSelected,
                ]}
                onPress={() => {
                  if (isToday) {
                    setCravingLevel(level);
                    Haptics.impactAsync(
                      level > 3 ? Haptics.ImpactFeedbackStyle.Heavy : 
                      level > 1 ? Haptics.ImpactFeedbackStyle.Medium :
                      Haptics.ImpactFeedbackStyle.Light
                    );
                  }
                }}
                disabled={!isToday}
                activeOpacity={0.7}
                hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
              >
                <LinearGradient
                  colors={isSelected ? 
                    [colors[0], colors[1], colors[0] + "CC"] : 
                    ["rgba(255,255,255,0.08)", "rgba(255,255,255,0.04)", "rgba(255,255,255,0.02)"]
                  }
                  style={styles.enhancedCravingButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.cravingButtonContent}>
                    <Text style={[
                      styles.enhancedCravingNumber,
                      isSelected && styles.enhancedCravingNumberSelected,
                    ]}>
                      {level}
                    </Text>
                    <Text style={[
                      styles.cravingIntensityLabel,
                      isSelected && styles.cravingIntensityLabelSelected,
                    ]} numberOfLines={1}>
                      {intensity}
                    </Text>
                    
                    {/* Visual intensity indicator */}
                    <View style={styles.intensityIndicator}>
                      {Array.from({ length: 5 }, (_, index) => (
                        <View
                          key={index}
                          style={[
                            styles.intensityDot,
                            {
                              backgroundColor: index < level ? 
                                (isSelected ? "#FFFFFF" : colors[0]) : 
                                "rgba(255,255,255,0.2)",
                              opacity: index < level ? 1 : 0.3,
                            }
                          ]}
                        />
                      ))}
                    </View>
                  </View>
                  
                  {/* Glow effect for selected */}
                  {isSelected && (
                    <View style={[
                      styles.cravingGlowEffect,
                      { backgroundColor: colors[0] + "40" }
                    ]} />
                  )}
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
        </View>
        
        {/* Craving level description */}
        <View style={styles.cravingDescriptionContainer}>
          <Text style={styles.cravingDescription}>
            {cravingLevel === 0 && "No cravings - feeling in control"}
            {cravingLevel === 1 && "Slight urges - easily manageable"}
            {cravingLevel === 2 && "Noticeable cravings - some effort needed"}
            {cravingLevel === 3 && "Moderate intensity - requires focus"}
            {cravingLevel === 4 && "Strong urges - challenging to resist"}
            {cravingLevel === 5 && "Intense cravings - need immediate support"}
          </Text>
        </View>
      </Animated.View>
    );
  };

  const renderJournalEntry = () => {
    const hasEntryForDate = pastEntries.some(entry => entry.date === currentDate.toDateString());
    const isViewingPastDay = !isToday;
    
    return (
      <Animated.View 
        style={[
          styles.enhancedJournalSection,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Text style={styles.enhancedSectionTitle}>
          {isToday ? "Today's Reflection" : 
           isViewingPastDay && hasEntryForDate ? "Your Reflection" :
           isViewingPastDay && !hasEntryForDate ? "No Entry for This Day" : "Today's Reflection"}
        </Text>
        
        {isViewingPastDay && !hasEntryForDate ? (
          <View style={styles.elegantNoEntryContainer}>
            <MaterialCommunityIcons 
              name="book-open-page-variant" 
              size={48} 
              color="#6B7280" 
            />
            <Text style={styles.elegantNoEntryText}>
              You didn't write a journal entry on this day.
            </Text>
            <Text style={styles.elegantNoEntrySubtext}>
              {isToday ? "Start writing your thoughts for today!" : "Navigate to today to create a new entry."}
            </Text>
          </View>
        ) : (
          <View style={styles.enhancedTextInputContainer}>
            <TextInput
              style={styles.enhancedTextInput}
              placeholder={isToday ? "How was your day? What happened? How did you handle challenges?" : "This is what you wrote..."}
              placeholderTextColor="#6B7280"
              multiline
              value={mainEntry}
              onChangeText={setMainEntry}
              textAlignVertical="top"
              editable={isToday}
            />
          </View>
        )}
      </Animated.View>
    );
  };

  const renderGratitude = () => {
    const hasEntryForDate = pastEntries.some(entry => entry.date === currentDate.toDateString());
    const isViewingPastDay = !isToday;
    
    if (isViewingPastDay && !hasEntryForDate) {
      return null; // Don't show gratitude section if no entry exists for past day
    }
    
    return (
      <Animated.View 
        style={[
          styles.enhancedGratitudeSection,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Text style={styles.enhancedSectionTitle}>
          {isToday ? "Three Things I'm Grateful For" : "What You Were Grateful For"}
        </Text>
        {gratitude.map((item, index) => (
          <View key={index} style={styles.enhancedGratitudeItem}>
            <View style={styles.enhancedGratitudeNumber}>
              <Text style={styles.enhancedGratitudeNumberText}>{index + 1}</Text>
            </View>
            <TextInput
              style={styles.enhancedGratitudeInput}
              placeholder={isToday ? `Something you're grateful for...` : "Nothing written..."}
              placeholderTextColor="#6B7280"
              value={item}
              onChangeText={(text) => {
                if (isToday) {
                  const newGratitude = [...gratitude];
                  newGratitude[index] = text;
                  setGratitude(newGratitude);
                }
              }}
              editable={isToday}
            />
          </View>
        ))}
      </Animated.View>
    );
  };

  const renderStats = () => {
    if (!isToday) {
      return null; // Don't show stats when viewing past days
    }
    
    return (
      <Animated.View 
        style={[
          styles.elegantStatsSection,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Text style={styles.elegantSectionTitle}>Your Progress</Text>
        <View style={styles.elegantStatsGrid}>
          <View style={styles.elegantStatCard}>
            <LinearGradient
              colors={["#000000", "#1e3a8a", "#3B82F6"]} // Black to blue theme
              style={styles.statCardGradient}
            >
              <MaterialCommunityIcons name="calendar-check" size={24} color="#FFFFFF" />
              <Text style={styles.modernStatNumber}>{stats.totalEntries}</Text>
              <Text style={styles.modernStatLabel}>Entries</Text>
            </LinearGradient>
          </View>
          
          <View style={styles.elegantStatCard}>
            <LinearGradient
              colors={["#0a0f1c", "#1e3a8a", "#60a5fa"]} // Dark blue to light blue theme
              style={styles.statCardGradient}
            >
              <MaterialCommunityIcons name="emoticon-happy" size={24} color="#FFFFFF" />
              <Text style={styles.modernStatNumber}>{stats.averageMood.toFixed(1)}</Text>
              <Text style={styles.modernStatLabel}>Avg Mood</Text>
            </LinearGradient>
          </View>
          
          <View style={styles.elegantStatCard}>
            <LinearGradient
              colors={["#1e293b", "#3b82f6", "#93c5fd"]} // Dark slate to blue theme
              style={styles.statCardGradient}
            >
              <MaterialCommunityIcons name="fire" size={24} color="#FFFFFF" />
              <Text style={styles.modernStatNumber}>{stats.streak}</Text>
              <Text style={styles.modernStatLabel}>Day Streak</Text>
            </LinearGradient>
          </View>
        </View>
      </Animated.View>
    );
  };

  const renderSaveButton = () => {
    if (!isToday) {
      return null; // Don't show save button when viewing past days
    }
    
    return (
      <Animated.View 
        style={[
          styles.modernSaveContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.modernSaveButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            saveEntry();
          }}
        >
          <LinearGradient
            colors={["#3B82F6", "#2563EB", "#1D4ED8"]}
            style={styles.modernSaveButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <MaterialCommunityIcons
              name="content-save"
              size={20}
              color="#FFFFFF"
            />
            <Text style={styles.modernSaveButtonText}>
              Save Entry
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  if (viewMode === 'history') {
    return (
      <ThemedView style={styles.container}>
        <StatusBar style="light" />
        <LinearGradient
          colors={["#0f172a", "#1e293b", "#334155"]}
          style={styles.gradient}
        >
          <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
            {renderHeader()}
            <PastEntriesView 
              entries={pastEntries}
              onEntrySelect={(entry) => {
                setSelectedEntry(entry);
                setCurrentDate(new Date(entry.date));
                setViewMode('today');
              }}
            />
          </SafeAreaView>
        </LinearGradient>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Enhanced Multi-layer Background */}
      <LinearGradient
        colors={[
          "#000000",      // Pure black
          "#0a0f1c",     // Very dark blue-black
          "#1e3a8a",     // Dark blue
          "#3b82f6",     // Light blue
          "#60a5fa"      // Lighter blue
        ]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Enhanced Overlay gradient for depth */}
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.25)",     // More blue
            "rgba(30, 58, 138, 0.15)",      // Dark blue
            "rgba(0, 0, 0, 0.1)",           // Black
            "transparent"
          ]}
          style={styles.overlayGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        {/* Enhanced floating particles */}
        {Array.from({ length: 20 }, (_, index) => (
          <FloatingParticle key={index} delay={index * 1500} />
        ))}

        <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
          {renderHeader()}
          
          <Animated.View
            style={[
              styles.elegantScrollView,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim.interpolate({
                  inputRange: [0, 50],
                  outputRange: [30, 0],
                }) }],
              }
            ]}
          >
            <ScrollView
              contentContainerStyle={styles.elegantScrollContent}
              showsVerticalScrollIndicator={false}
            >
              {renderMoodSelector()}
              {renderCravingSelector()}
              {renderJournalEntry()}
              {renderGratitude()}
              {renderStats()}
              {renderSaveButton()}
            </ScrollView>
          </Animated.View>
        </SafeAreaView>

        {/* Emergency Modal */}
        <EmergencyModal 
          visible={showEmergency}
          onClose={() => setShowEmergency(false)}
        />
      </LinearGradient>
    </ThemedView>
  );
}
