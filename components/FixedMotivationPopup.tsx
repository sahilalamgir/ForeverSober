import React from "react";
import {
  View,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import * as Haptics from "expo-haptics";

interface MotivationPopupProps {
  visible: boolean;
  onClose: () => void;
}

const motivationalQuotes = [
  "Every day sober is a victory. You're rewriting your story with courage and determination.",
  "Small steps lead to big changes. Each moment of sobriety builds your foundation of strength.",
  "Your health, happiness, and future are worth every effort you're making today.",
  "Focus on this moment. You've conquered every challenge that brought you here.",
  "Each sober day opens new possibilities. Your best days are still ahead of you.",
  "Progress, not perfection. You're still moving forward every single day.",
];

const inspirationalTips = [
  "🌱 Practice gratitude daily",
  "💪 Celebrate small wins", 
  "🧘 Try meditation",
  "🏃 Stay physically active",
  "📚 Read inspiring books",
  "🤝 Connect with supportive people",
];

export const FixedMotivationPopup: React.FC<MotivationPopupProps> = ({
  visible,
  onClose,
}) => {
  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <MaterialCommunityIcons
              name="heart-multiple"
              size={32}
              color="#3B82F6"
            />
            <ThemedText style={styles.title}>
              Daily Motivation
            </ThemedText>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleClose}
            >
              <MaterialCommunityIcons
                name="close"
                size={20}
                color="#9CA3AF"
              />
            </TouchableOpacity>
          </View>

          {/* Content - Fixed Layout */}
          <View style={styles.contentContainer}>
            <ScrollView 
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              {/* Quote */}
              <View style={styles.section}>
                <ThemedText style={styles.sectionTitle}>
                  💬 Inspirational Quote
                </ThemedText>
                <ThemedText style={styles.quoteText}>
                  "{randomQuote}"
                </ThemedText>
              </View>

              {/* Affirmation */}
              <View style={styles.section}>
                <ThemedText style={styles.sectionTitle}>
                  ✨ Today's Affirmation
                </ThemedText>
                <ThemedText style={styles.text}>
                  "I am choosing healing over habit. I am stronger than my struggles. I deserve peace and happiness."
                </ThemedText>
              </View>

              {/* Tips */}
              <View style={styles.section}>
                <ThemedText style={styles.sectionTitle}>
                  💡 Quick Inspiration Boosters
                </ThemedText>
                {inspirationalTips.map((tip, index) => (
                  <View key={index} style={styles.tipItem}>
                    <ThemedText style={styles.tipText}>{tip}</ThemedText>
                  </View>
                ))}
              </View>

              {/* Motivational Stats */}
              <View style={styles.section}>
                <ThemedText style={styles.sectionTitle}>
                  🌟 Remember
                </ThemedText>
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <ThemedText style={styles.statEmoji}>💪</ThemedText>
                    <ThemedText style={styles.statLabel}>You're Strong</ThemedText>
                  </View>
                  <View style={styles.statItem}>
                    <ThemedText style={styles.statEmoji}>⭐</ThemedText>
                    <ThemedText style={styles.statLabel}>You Matter</ThemedText>
                  </View>
                  <View style={styles.statItem}>
                    <ThemedText style={styles.statEmoji}>🚀</ThemedText>
                    <ThemedText style={styles.statLabel}>Keep Going</ThemedText>
                  </View>
                </View>
              </View>

              {/* Footer */}
              <View style={styles.footer}>
                <MaterialCommunityIcons
                  name="heart"
                  size={24}
                  color="#EF4444"
                />
                <ThemedText style={styles.footerText}>
                  You're doing amazing. Keep going! 🌟
                </ThemedText>
                <ThemedText style={styles.footerSubtext}>
                  Every moment of sobriety is a victory worth celebrating.
                </ThemedText>
              </View>
            </ScrollView>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContainer: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    width: "100%",
    maxWidth: 400,
    height: "80%",
    borderWidth: 1,
    borderColor: "#3B82F6",
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(59, 130, 246, 0.3)",
    backgroundColor: "#1E293B",
  },
  title: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    flex: 1,
    textAlign: "center",
    marginLeft: 10,
  },
  closeButton: {
    padding: 8,
    backgroundColor: "rgba(156, 163, 175, 0.2)",
    borderRadius: 15,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: "#1E293B",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 20,
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 15,
    padding: 18,
    borderLeftWidth: 4,
    borderLeftColor: "#3B82F6",
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  quoteText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 24,
    fontStyle: "italic",
  },
  text: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 20,
  },
  tipItem: {
    backgroundColor: "rgba(249, 250, 251, 0.1)",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "rgba(156, 163, 175, 0.3)",
  },
  tipText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    fontWeight: "600",
    textAlign: "center",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statEmoji: {
    fontSize: 24,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    fontWeight: "600",
    textAlign: "center",
  },
  footer: {
    alignItems: "center",
    paddingVertical: 20,
    gap: 8,
  },
  footerText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#E5E7EB",
    fontWeight: "700",
    textAlign: "center",
  },
  footerSubtext: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 18,
  },
}); 